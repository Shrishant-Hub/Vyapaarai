
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.chat import router as chat_router
from routes.products import router as products_router

app = FastAPI(
    title="VyapaarAI API",
    description="AI-powered backend for VyapaarAI",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API routes
app.include_router(chat_router)
app.include_router(products_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to VyapaarAI Backend!"
    }


@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "project": "VyapaarAI"
    }
