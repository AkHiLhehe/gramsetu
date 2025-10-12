import os

from app import models
from app.database import engine
from app.routers import (analytics, auth, crop, farmer, market, notifications,
                         transactions, vendor)
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# This will recreate all tables with correct schema
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Gram Backend API", version="3.0", description="Complete Agricultural AI Platform")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(crop.router, prefix="/crops", tags=["Crops"])
app.include_router(farmer.router, prefix="/farmers", tags=["Farmers"])
app.include_router(vendor.router, prefix="/vendors", tags=["Vendors"])
app.include_router(market.router, prefix="/market", tags=["Market"])
app.include_router(analytics.router, prefix="/analytics", tags=["Analytics & ML"])
app.include_router(notifications.router, prefix="/notifications", tags=["Notifications"])
app.include_router(transactions.router, prefix="/transactions", tags=["Transactions"])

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
            "Marketplace & Transactions"
        ]
    }

@app.get("/health")
def health_check():
    return {"status": "healthy", "timestamp": "2024-01-01T00:00:00Z"}