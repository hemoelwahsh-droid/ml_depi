from fastapi import APIRouter
from pydantic import BaseModel
import pandas as pd
import pickle

# ======================================
# Router
# ======================================

router = APIRouter(
    prefix="/alzheimer",
    tags=["Alzheimer"]
)

# ==========================
# Load Model
# ==========================

with open("models/alzheimer/alzheimer_model.pkl", "rb") as f:
    model = pickle.load(f)

# ==========================
# Load Scaler
# ==========================

with open("models/alzheimer/alzheimer_scaler.pkl", "rb") as f:
    scaler = pickle.load(f)

# ==========================
# Load Label Encoders
# ==========================

with open("models/alzheimer/alzheimer_label_encoders.pkl", "rb") as f:
    label_encoders = pickle.load(f)

# ==========================
# Load Target Encoder
# ==========================

with open("models/alzheimer/alzheimer_target_encoder.pkl", "rb") as f:
    target_encoder = pickle.load(f)

# ======================================
# Input Schema
# ======================================

class Patient(BaseModel):
    data: dict

# ======================================
# Home
# ======================================

@router.get("/")
def home():
    return {
        "message": "Alzheimer Prediction API is Running"
    }

# ======================================
# Prediction
# ======================================

@router.post("/predict")
def predict(patient: Patient):

    df = pd.DataFrame([patient.data])

    # Encode categorical columns
    for col in label_encoders:

        value = str(df.loc[0, col])

        if value not in label_encoders[col].classes_:
            return {
                "error": f"Unknown value '{value}' in column '{col}'"
            }

        df[col] = label_encoders[col].transform(df[col].astype(str))

    # Scale
    df_scaled = scaler.transform(df)

    # Predict
    prediction = model.predict(df_scaled)

    prediction = target_encoder.inverse_transform(prediction)

    return {
        "prediction": prediction[0]
    }