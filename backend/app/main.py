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

# ---- DB: ensure tables exist ----
models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Gram Backend API",
    version="3.0",
    description="Complete Agricultural AI Platform",
)

# ---- CORS ----
# Prefer explicit origins when allow_credentials=True
ALLOWED_ORIGINS = [
    "http://localhost:5173",  # Vite dev
    # === Replace with your exact deployed frontends ===
    "https://gramsetu-4ddodek59-hansikareddy40s-projects.vercel.app",  # Vercel
    # (Optional) If you ever host a static frontend elsewhere, add it here
]

# If you truly want wildcard origins, set allow_credentials=False instead.
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,   # or ["*"] with allow_credentials=False
    allow_credentials=True,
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
