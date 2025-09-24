# app.py
from flask import Flask, jsonify
from flask_cors import CORS
import speech_recognition as sr
import pickle
import pandas as pd
import re

app = Flask(__name__)
CORS(app)

# Modeli yükle
with open("onemodel.pkl", "rb") as file:
    model = pickle.load(file)

# Özellik çıkarımı
def extract_features(text):
    features = {}

    age_match = re.search(r"(\d+)\s*(yaş|yaşındayım|yaşım)", text.lower())
    features["age"] = int(age_match.group(1)) if age_match else 45

    features["sex"] = 1 if "erkek" in text.lower() else 0 if "kadın" in text.lower() else 1

    cp_mapping = {
        "tipik anjina": 0, "atipik anjina": 1,
        "anjinal olmayan ağrı": 2, "asemptomatik": 3,"asemptomatik ağrı": 3,
        "asemptomatik ağrılar": 3, "tipik":0, "atipik":1, "anjinal":2, "anjina":2,"anjin":2,"anji":2,
    }
    # Anahtarları uzunluklarına göre sıralayıp eşle
    sorted_keys = sorted(cp_mapping.keys(), key=lambda x: -len(x))
    features["cp"] = next((cp_mapping[key] for key in sorted_keys if key in text.lower()), 0)

    bp_match = re.search(r"tansiyon(?:um)?\s*(\d+)", text.lower())
    features["trtbps"] = int(bp_match.group(1)) if bp_match else 120

    chol_match = re.search(r"kolesterol(?:üm)?\s*(\d+)", text.lower())    #kolesterol 200 iste girdi
    features["chol"] = int(chol_match.group(1)) if chol_match else 200

    lower_text = text.lower()

    if any(x in lower_text for x in ["şekerim çok", "şeker çok", "çok"]):
      features["fbs"] = 1
    elif any(x in lower_text for x in ["şekerim az", "şeker az", "az"]):
      features["fbs"] = 0
    else:
      features["fbs"] = 0  # Varsayılan

    ecg_mapping = {
    "hipertrofi": 2, "hiper": 2,
    "anormal ekg": 1, "anormal":1,
    "normal ekg": 0,
    }
    text_lower = text.lower()
    features["restecg"] = next(
     (ecg_mapping[key] for key in sorted(ecg_mapping, key=len, reverse=True) if key in text_lower), 0
    )#anormal ile normalin aynı algılanmaması için


    hr_match = re.search(r"kalp(?:\s+(hızım|hızı|hızlı|hız|atışım|nabzım))?\s*(\d+)", text.lower())
    features["thalachh"] = int(hr_match.group(2)) if hr_match else 150

    if "anjina var" in text.lower() or "var" in text.lower():
     features["exng"] = 0
    elif "anjina yok" in text.lower() or "yok" in text.lower():
        features["exng"] = 1
    else:
      features["exng"] = 1  # Varsayılan: yok

    oldpeak_match = re.search(r"st depresyonu (\d+(\.\d+)?)", text.lower())
    features["oldpeak"] = float(oldpeak_match.group(1)) if oldpeak_match else 1.0

    slp_mapping = {"yükselici": 0,"yüksel":0, "yatay": 1, "düşüş": 2, "düş":2}
    features["slp"] = next((slp_mapping[key] for key in slp_mapping if key in text.lower()), 1)

    caa_match = re.search(r"damar sayım (\d+)", text)
    features["caa"] = int(caa_match.group(1)) if caa_match else 0

    thall_mapping = {"sabit": 1, "normal": 2, "tersine çevrilebilir": 3,"ters":3,"tersine":3}
    features["thall"] = next((thall_mapping[key] for key in thall_mapping if key in text.lower()), 2)

    return [
        features["age"], features["sex"], features["cp"], features["trtbps"], features["chol"],
        features["fbs"], features["restecg"], features["thalachh"], features["exng"], features["oldpeak"],
        features["slp"], features["caa"], features["thall"]
    ]

# Model tahmini
def predict_heart_attack(features):
    columns = ['age', 'sex', 'cp', 'trtbps', 'chol', 'fbs',
               'restecg', 'thalachh', 'exng', 'oldpeak', 'slp', 'caa', 'thall']
    df = pd.DataFrame([features], columns=columns)

    df['caa'] = df['caa'].astype(int)
    df['slp'] = df['slp'].astype(int)

    df = pd.get_dummies(df, columns=['restecg', 'thall', 'cp'], drop_first=False)

    expected_columns = [
        'age', 'sex', 'trtbps', 'chol', 'fbs', 'thalachh', 'exng', 'oldpeak', 'slp', 'caa',
        'restecg_0', 'restecg_1', 'restecg_2',
        'thall_1', 'thall_2', 'thall_3',
        'cp_0', 'cp_1', 'cp_2', 'cp_3'
    ]
    for col in expected_columns:
        if col not in df.columns:
            df[col] = 0

    df = df[expected_columns]

    prediction = model.predict(df)[0]
    probability = model.predict_proba(df)[0][1]
    return prediction, probability

# Sesli giriş API
@app.route("/api/speech-to-text", methods=["POST"])
def speech_to_text():
    recognizer = sr.Recognizer()
    with sr.Microphone() as source:
        audio = recognizer.listen(source)

        try:
            text = recognizer.recognize_google(audio, language="tr-TR")
            print("Algılanan metin:", text)

            features = extract_features(text)
            prediction, probability = predict_heart_attack(features)
            return jsonify({
                "text": text,
                "features": features,
                "prediction": int(prediction),
                "probability": float(probability)
            })
        except sr.UnknownValueError:
            return jsonify({"error": "Ses anlaşılamadı"}), 400
        except sr.RequestError:
            return jsonify({"error": "Google API hatası"}), 500


if __name__ == "__main__":
    app.run(debug=True)
