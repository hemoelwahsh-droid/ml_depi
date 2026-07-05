from fastapi import APIRouter
from pydantic import BaseModel
import pickle
import pandas as pd

# ======================================
# Router
# ======================================

router = APIRouter(
    prefix="/kidney",
    tags=["Kidney"]
)

# ======================================
# Load Model
# ======================================

with open("models/kidney/kidney_model.pkl", "rb") as f:
    model = pickle.load(f)

with open("models/kidney/kidney_scaler.pkl", "rb") as f:
    scaler = pickle.load(f)

# ======================================
# Input Schema
# ======================================

class KidneyInput(BaseModel):

    anemia: float
    urinary_sediment_microscopy_results: float
    family_history_of_chronic_kidney_disease: float
    pus_cells_in_urine: float
    diabetes_mellitus: float
    appetite: float
    cholesterol_level: float
    smoking_status: float
    red_blood_cells_in_urine: float
    random_blood_glucose_level: float


# ======================================
# Home
# ======================================

@router.get("/")
def home():
    return {
        "message": "Kidney Disease Prediction API is Running Successfully"
    }


# ======================================
# Prediction
# ======================================

@router.post("/predict")
def predict(data: KidneyInput):

    input_data = pd.DataFrame([{

        "anemia_(yes/no)": data.anemia,
        "urinary_sediment_microscopy_results": data.urinary_sediment_microscopy_results,
        "family_history_of_chronic_kidney_disease": data.family_history_of_chronic_kidney_disease,
        "pus_cells_in_urine": data.pus_cells_in_urine,
        "diabetes_mellitus_(yes/no)": data.diabetes_mellitus,
        "appetite_(good/poor)": data.appetite,
        "cholesterol_level": data.cholesterol_level,
        "smoking_status": data.smoking_status,
        "red_blood_cells_in_urine": data.red_blood_cells_in_urine,
        "random_blood_glucose_level_(mg/dl)": data.random_blood_glucose_level

    }])

    input_scaled = scaler.transform(input_data)

    prediction = model.predict(input_scaled)
    prediction = int(prediction[0])

    labels = {
        0: "No Disease",
        1: "Low Risk",
        2: "Moderate Risk",
        3: "High Risk",
        4: "Severe Disease"
    }

    return {
        "prediction": prediction,
        "result": labels[prediction]
    }