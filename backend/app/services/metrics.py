from __future__ import annotations

from typing import Optional

import pandas as pd


def get_summary(
    df: pd.DataFrame,
    fecha_inicio: Optional[str] = None,
    fecha_fin: Optional[str] = None,
) -> dict:
    df = _apply_date_filter(df, fecha_inicio, fecha_fin)
    return {
        "total_ventas": round(float(df["monto"].sum()), 2),
        "total_unidades": int(df["unidades"].sum()),
        "num_categorias": int(df["categoria"].nunique()),
        "num_skus": int(df["sku"].nunique()),
        "periodo": {
            "inicio": df["fecha"].min().strftime("%Y-%m-%d"),
            "fin": df["fecha"].max().strftime("%Y-%m-%d"),
        },
    }


def get_categories(
    df: pd.DataFrame,
    sort_by: str = "ventas",
    order: str = "desc",
) -> dict:
    total_ventas = df["monto"].sum()
    grouped = (
        df.groupby("categoria")
        .agg(
            ventas_total=("monto", "sum"),
            unidades_total=("unidades", "sum"),
            num_skus=("sku", "nunique"),
        )
        .reset_index()
    )
    grouped["participacion_pct"] = (grouped["ventas_total"] / total_ventas * 100).round(2)
    grouped["ventas_total"] = grouped["ventas_total"].round(2)

    col_map = {"ventas": "ventas_total", "unidades": "unidades_total", "skus": "num_skus"}
    sort_col = col_map.get(sort_by, "ventas_total")
    grouped = grouped.sort_values(sort_col, ascending=(order == "asc"))

    return {
        "categorias": [
            {
                "id": row["categoria"].lower().replace(" ", "_"),
                "nombre": row["categoria"],
                "ventas_total": row["ventas_total"],
                "unidades_total": int(row["unidades_total"]),
                "participacion_pct": row["participacion_pct"],
                "num_skus": int(row["num_skus"]),
            }
            for _, row in grouped.iterrows()
        ]
    }


def get_category_skus(
    df: pd.DataFrame,
    categoria_id: str,
    top: int = 20,
    sort_by: str = "ventas",
) -> Optional[dict]:
    mask = df["categoria"].str.lower().str.replace(" ", "_") == categoria_id.lower()
    cat_df = df[mask]
    if cat_df.empty:
        return None

    categoria_nombre = cat_df["categoria"].iloc[0]
    total_cat_ventas = cat_df["monto"].sum()

    grouped = (
        cat_df.groupby(["sku", "producto"])
        .agg(
            ventas_total=("monto", "sum"),
            unidades_total=("unidades", "sum"),
        )
        .reset_index()
    )
    grouped["precio_promedio"] = (grouped["ventas_total"] / grouped["unidades_total"]).round(2)
    grouped["participacion_categoria_pct"] = (
        grouped["ventas_total"] / total_cat_ventas * 100
    ).round(2)
    grouped["ventas_total"] = grouped["ventas_total"].round(2)

    col_map = {"ventas": "ventas_total", "unidades": "unidades_total"}
    sort_col = col_map.get(sort_by, "ventas_total")
    grouped = grouped.sort_values(sort_col, ascending=False).head(top)

    return {
        "categoria": categoria_nombre,
        "skus": [
            {
                "sku": row["sku"],
                "producto": row["producto"],
                "ventas_total": row["ventas_total"],
                "unidades_total": int(row["unidades_total"]),
                "precio_promedio": row["precio_promedio"],
                "participacion_categoria_pct": row["participacion_categoria_pct"],
            }
            for _, row in grouped.iterrows()
        ],
    }


def get_trend(
    df: pd.DataFrame,
    granularidad: str = "mes",
    categoria: Optional[str] = None,
) -> dict:
    if categoria:
        mask = df["categoria"].str.lower().str.replace(" ", "_") == categoria.lower()
        df = df[mask]

    df = df.copy()
    freq = "M" if granularidad == "mes" else "W"
    df["periodo"] = df["fecha"].dt.to_period(freq).astype(str)

    grouped = (
        df.groupby("periodo")
        .agg(ventas=("monto", "sum"), unidades=("unidades", "sum"))
        .reset_index()
        .sort_values("periodo")
    )
    grouped["ventas"] = grouped["ventas"].round(2)

    return {
        "granularidad": granularidad,
        "serie": [
            {"periodo": row["periodo"], "ventas": row["ventas"], "unidades": int(row["unidades"])}
            for _, row in grouped.iterrows()
        ],
    }


def _apply_date_filter(
    df: pd.DataFrame,
    fecha_inicio: Optional[str],
    fecha_fin: Optional[str],
) -> pd.DataFrame:
    if fecha_inicio:
        df = df[df["fecha"] >= pd.to_datetime(fecha_inicio)]
    if fecha_fin:
        df = df[df["fecha"] <= pd.to_datetime(fecha_fin)]
    return df
