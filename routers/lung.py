from fastapi import APIRouter
from pydantic import BaseModel
import pickle
import pandas as pd

# ======================================
# Router
# ======================================

router = APIRouter(
    prefix="/lung",
    tags=["Lung"]
)

# ======================================
# Load Model Files
# ======================================

with open("models/lung/lung_cancer_xgb_model.pkl", "rb") as f:
    model = pickle.load(f)

with open("models/lung/lung_scaler.pkl", "rb") as f:
    scaler = pickle.load(f)

print(scaler.feature_names_in_)    

# ======================================
# Input Schema
# ======================================

class LungInput(BaseModel):
    pack_years: int
    crp_level: int
    xray_abnormal: int
    copd: int
    chronic_cough: int
    cigarettes_per_day: int
    fev1_x10: int
    family_history_cancer: int
    gender: int
    occupational_exposure: int

# ======================================
# Home
# ======================================

@router.get("/")
def home():
    return {
        "message": "Lung Cancer Prediction API is Running Successfully"
    }

# ======================================
# Prediction
# ======================================

@router.post("/predict")
def predict(data: LungInput):

    input_data = pd.DataFrame([data.model_dump()])

    input_scaled = scaler.transform(input_data)

    prediction = model.predict(input_scaled)

    return {
        "prediction": int(prediction[0])
    }