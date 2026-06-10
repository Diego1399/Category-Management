from pydantic import BaseModel


class Periodo(BaseModel):
    inicio: str
    fin: str


class SummaryResponse(BaseModel):
    total_ventas: float
    total_unidades: int
    num_categorias: int
    num_skus: int
    periodo: Periodo


class CategoriaItem(BaseModel):
    id: str
    nombre: str
    ventas_total: float
    unidades_total: int
    participacion_pct: float
    num_skus: int


class CategoriesResponse(BaseModel):
    categorias: list[CategoriaItem]


class SKUItem(BaseModel):
    sku: str
    producto: str
    ventas_total: float
    unidades_total: int
    precio_promedio: float
    participacion_categoria_pct: float


class CategorySKUsResponse(BaseModel):
    categoria: str
    skus: list[SKUItem]


class TrendPoint(BaseModel):
    periodo: str
    ventas: float
    unidades: int


class TrendResponse(BaseModel):
    granularidad: str
    serie: list[TrendPoint]
