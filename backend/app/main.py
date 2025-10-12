# backend/app/main.py
import os
from datetime import datetime, timezone

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app import models
from app.database import engine
from app.routers import (
    analytics,
    auth,
    crop,
    farmer,
    market,
    notifications,
    transactions,
    vendor,
)

# ---- DB: create tables if they don't exist ----
# NOTE: This touches the DB at startup. If your DB isn't reachable yet,
# you can move this into a startup event.
models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Gram Backend API",
    version="3.0",
    description="Complete Agricultural AI Platform",
)

# ---- CORS ----
# Set CORS_ORIGINS in your Render/Vercel env as a comma-separated list, e.g.:
# CORS_ORIGINS=https://your-frontend.vercel.app,http://localhost:5173
env_origins = os.getenv("CORS_ORIGINS", "").strip()
if env_origins:
    ALLOWED_ORIGINS = [o.strip().rstrip("/") for o in env_origins.split(",") if o.strip()]
    app.add_middleware(
        CORSMiddleware,
        allow_origins=ALLOWED_ORIGINS,
        allow_credentials=True,   # allowed because origins are explicit
        allow_methods=["*"],
        allow_headers=["*"],
    )
else:
    # Safe default: wildcard origins but NO credentials (required by browsers)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=False,
        allow_methods=["*"],
        allow_headers=["*"],
    )

# ---- Routers ----
app.include_router(auth.router)
app.include_router(crop.router, prefix="/crops", tags=["Crops"])
app.include_router(farmer.router, prefix="/farmers", tags=["Farmers"])
app.include_router(vendor.router, prefix="/vendors", tags=["Vendors"])
app.include_router(market.router, prefix="/market", tags=["Market"])
app.include_router(analytics.router, prefix="/analytics", tags=["Analytics & ML"])
app.include_router(notifications.router, prefix="/notifications", tags=["Notifications"])
app.include_router(transactions.router, prefix="/transactions", tags=["Transactions"])

# ---- Health & Root ----
@app.get("/")
def root():
    return {
        "message": "Gram Backend API - Active",
        "version": "3.0",
        "features": [
            "Price Prediction (Markov Chain + Live API)",
            "Weather Forecasting (Markov Chain + Live API)",
            "Image-based Disease Detection (AI Model)",
            "Advanced Crop Recommendations",
            "Environmental Disease Risk Assessment",
            "Farmer/Vendor Management",
            "Marketplace & Transactions",
        ],
    }

@app.get("/health")
def health_check():
    return {"status": "healthy", "timestamp": datetime.now(timezone.utc).isoformat()}
