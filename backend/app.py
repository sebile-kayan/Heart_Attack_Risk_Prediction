from fastapi import FastAPI
import pickle
import pandas as pd
import pickle
import openai
import os
from dotenv import load_dotenv
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

# 📌 API anahtarını güvenli şekilde yükle
load_dotenv()
openai.api_key = os.getenv("OPENAI_API_KEY")


# FastAPI uygulamasını oluştur
app = FastAPI()

# CORS middleware ekleyelim, böylece frontend erişebilir
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Gerekirse belirli domainleri ekleyebilirsin
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modeli yükle
with open("onemodel.pkl", "rb") as file:
    model = pickle.load(file)


# API'ye gelecek isteklerin veri formatını tanımlayalım
class HeartAttackRequest(BaseModel):
    age: int
    sex: int
    cp: int
    trtbps: int
    chol: int
    fbs: int
    restecg: int
    thalachh: int
    exng: int
    oldpeak: float
    slp: int
    caa: int
    thall: int

@app.post("/predict")
def predict_heart_attack(data: HeartAttackRequest):

    columns = [
        "age", "sex", "cp", "trtbps", "chol", "fbs", "restecg",
        "thalachh", "exng", "oldpeak", "slp", "caa", "thall"
    ]
    
    df = pd.DataFrame([data.dict().values()], columns=columns)
    
    # Gerekli encoding işlemleri
    df["caa"] = df["caa"].astype(int)
    df["slp"] = df["slp"].astype(int)
    df = pd.get_dummies(df, columns=["restecg", "thall", "cp"], drop_first=False)
    
    # Modelin beklediği sütunlar
    expected_columns = [
        "age", "sex", "trtbps", "chol", "fbs", "thalachh", "exng", "oldpeak", "slp", "caa",
        "restecg_0", "restecg_1", "restecg_2",
        "thall_1", "thall_2", "thall_3",
        "cp_0", "cp_1", "cp_2", "cp_3"
    ]
    
    for col in expected_columns:
        if col not in df.columns:
            df[col] = 0

    df = df[expected_columns]
    
    prediction = model.predict(df)
    probability = model.predict_proba(df)[0][1]  # Risk yüzdelik tahmni için yapıldı ama kullanmadım. Mantıklı bulmadım böyle bir yüzde tahmini sağlık konusunda yeterli değil.
    return {"prediction": int(prediction[0])}


