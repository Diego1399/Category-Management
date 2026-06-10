from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import categories, sales, summary

app = FastAPI(title="Category Management API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(summary.router, prefix="/api")
app.include_router(categories.router, prefix="/api")
app.include_router(sales.router, prefix="/api")


@app.post("/api/reload")
def reload_data():
    from app.services.data_loader import reload
    reload()
    return {"status": "reloaded"}
