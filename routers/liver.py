from fastapi import APIRouter
from pydantic import BaseModel
import pickle
import pandas as pd

# ======================================
# Router
# ======================================

router = APIRouter(
    prefix="/liver",
    tags=["Liver"]
)

# ======================================
# Load Model Files
# ======================================

with open("models/liver/xgb_model.pkl", "rb") as f:
    model = pickle.load(f)

with open("models/liver/scaler.pkl", "rb") as f:
    scaler = pickle.load(f)

with open("models/liver/target_encoder.pkl", "rb") as f:
    target_encoder = pickle.load(f)

# ======================================
# Input Schema
# ======================================

class LiverInput(BaseModel):

    Triglycerides: int
    INR: float
    Sym_Fatigue: int
    ALT: float
    Sym_Dark_Urine: int
    Sym_Jaundice: int
    GGT: int
    AST: float
    Albumin: float
    Comorb_Diabetes: int

# ======================================
# Home
# ======================================

@router.get("/")
def home():
    return {
        "message": "Liver Disease API is Running Successfully"
    }

# ======================================
# Prediction
# ======================================

@router.post("/predict")
def predict(data: LiverInput):

    input_data = pd.DataFrame([data.model_dump()])

    input_scaled = scaler.transform(input_data)

    prediction = model.predict(input_scaled)

    result = target_encoder.inverse_transform(prediction)

    return {
        "prediction": result[0]
    }