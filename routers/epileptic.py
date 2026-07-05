from fastapi import APIRouter
from pydantic import BaseModel
import pickle
import pandas as pd

# ======================================
# Router
# ======================================

router = APIRouter(
    prefix="/epileptic",
    tags=["Epileptic"]
)

# ======================================
# Load Model Files
# ======================================

with open("models/epileptic/epileptic_rf_model.pkl", "rb") as f:
    model = pickle.load(f)

with open("models/epileptic/epileptic_scaler.pkl", "rb") as f:
    scaler = pickle.load(f)

# ======================================
# Input Schema
# ======================================

class EpilepticInput(BaseModel):
    x160: float
    x157: float
    x44: float
    x31: float
    x45: float
    x12: float
    x105: float
    x3: float
    x85: float
    x13: float

# ======================================
# Home
# ======================================

@router.get("/")
def home():
    return {
        "message": "Epileptic Seizure Detection API is Running Successfully"
    }

# ======================================
# Prediction
# ======================================

@router.post("/predict")
def predict(data: EpilepticInput):

    input_data = pd.DataFrame([data.model_dump()])

    input_scaled = scaler.transform(input_data)

    prediction = model.predict(input_scaled)

    return {
        "prediction": int(prediction[0])
    }