from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="AquaFlow API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[f"http://{host}:{port}" for host in ("localhost", "127.0.0.1") for port in range(3000, 3020)],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Sensor(BaseModel):
    id: int
    location: str
    flow_rate: float
    pressure: float
    status: str
    leak_risk: float
    last_updated: str

class Alert(BaseModel):
    id: int
    location: str
    type: str
    severity: str
    timestamp: str
    resolved: bool = False

class WaterUsage(BaseModel):
    date: str
    total_usage: float
    avg_flow_rate: float
    leaks_detected: int

@app.get("/")
async def root():
    return {"message": "AquaFlow API - Smart Water Leakage Detection", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/sensors", response_model=List[Sensor])
async def get_sensors():
    sensors = [
        {"id": 1, "location": "Main Pipeline A", "flow_rate": 120, "pressure": 45, "status": "normal", "leak_risk": 5, "last_updated": datetime.now().isoformat()},
        {"id": 2, "location": "Residential Zone B", "flow_rate": 85, "pressure": 38, "status": "normal", "leak_risk": 12, "last_updated": datetime.now().isoformat()},
        {"id": 3, "location": "Industrial Sector C", "flow_rate": 200, "pressure": 52, "status": "warning", "leak_risk": 35, "last_updated": datetime.now().isoformat()},
        {"id": 4, "location": "Agricultural Area D", "flow_rate": 150, "pressure": 41, "status": "normal", "leak_risk": 8, "last_updated": datetime.now().isoformat()},
    ]
    return sensors

@app.get("/api/sensors/{sensor_id}", response_model=Sensor)
async def get_sensor(sensor_id: int):
    sensors = await get_sensors()
    for sensor in sensors:
        if sensor["id"] == sensor_id:
            return sensor
    raise HTTPException(status_code=404, detail="Sensor not found")

@app.get("/api/alerts", response_model=List[Alert])
async def get_alerts():
    alerts = []
    alert_types = ["Leak Detected", "Pressure Drop", "Flow Anomaly", "Sensor Malfunction"]
    
    for i in range(random.randint(0, 5)):
        alerts.append(Alert(
            id=i,
            location=f"Zone {chr(65 + i)}",
            type=random.choice(alert_types),
            severity=random.choice(["high", "medium", "low"]),
            timestamp=datetime.now().isoformat(),
            resolved=random.choice([True, False])
        ))
    
    return alerts

@app.post("/api/alerts/{alert_id}/resolve")
async def resolve_alert(alert_id: int):
    return {"message": "Alert resolved", "alert_id": alert_id, "resolved": True}

@app.get("/api/usage-stats", response_model=List[WaterUsage])
async def get_usage_stats():
    stats = []
    for i in range(7):
        stats.append(WaterUsage(
            date=datetime.now().isoformat(),
            total_usage=random.uniform(1000, 5000),
            avg_flow_rate=random.uniform(80, 200),
            leaks_detected=random.randint(0, 3)
        ))
    return stats

@app.post("/api/analyze-leak")
async def analyze_leak(sensor_id: int, flow_data: List[float]):
    avg_flow = sum(flow_data) / len(flow_data)
    expected_flow = 150
    deviation = abs(avg_flow - expected_flow) / expected_flow
    
    has_leak = deviation > 0.2
    
    return {
        "has_leak": has_leak,
        "leak_severity": "high" if deviation > 0.4 else "medium" if deviation > 0.2 else "low",
        "estimated_loss": round((expected_flow - avg_flow) * 60 * 24, 2) if has_leak else 0,
        "confidence": round(random.uniform(0.85, 0.98), 2)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
