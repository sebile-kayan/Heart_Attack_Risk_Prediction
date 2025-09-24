import streamlit as st
import pickle
import numpy as np
import speech_recognition as sr
import re


def load_model():
    with open("onemodel.pkl", "rb") as file:
        model = pickle.load(file)
    
    # Eğer model bir sklearn sınıflandırıcı değilse hata verelim
    if not hasattr(model, 'predict'):
        raise ValueError("Yüklenen model sklearn sınıflandırıcısı değil!")
    return model

def predict_heart_attack(model, features):
    import pandas as pd

    # Özellik isimleri
    columns = ['age', 'sex', 'cp', 'trtbps', 'chol', 'fbs',
               'restecg', 'thalachh', 'exng', 'oldpeak', 'slp', 'caa', 'thall']

    df = pd.DataFrame([features], columns=columns)

    # Label Encoding (sıralı kategorik)
    df['caa'] = df['caa'].astype(int)
    df['slp'] = df['slp'].astype(int)

    # One-Hot Encoding (sırasız kategorik)
    df = pd.get_dummies(df, columns=['restecg', 'thall', 'cp'], drop_first=False)

    # Modelin beklediği sütunlar
    expected_columns = [
        'age', 'sex', 'trtbps', 'chol', 'fbs', 'thalachh', 'exng', 'oldpeak', 'slp', 'caa',
        'restecg_0', 'restecg_1', 'restecg_2',
        'thall_1', 'thall_2', 'thall_3',
        'cp_0', 'cp_1', 'cp_2', 'cp_3'
    ]

    # Eksik kolonları sıfırla tamamla
    for col in expected_columns:
        if col not in df.columns:
            df[col] = 0

 
    # Kolon sırasını koru
    df = df[expected_columns]

    prediction = model.predict(df)
    probability = model.predict_proba(df)[0][1]
    # print("Streamlit Model Tahmini:", prediction)
    # print("Streamlit Model İhtimali:", probability)
    # print("Streamlit - Tahmine Gönderilen Veri:", df.head())

    return prediction[0], probability



st.set_page_config(page_title="Kalp Krizi Tahmin Uygulaması", layout="centered")
st.markdown(
    """
    <style>
    body {
        background-color: #f0f2f6;
        color: #333333;
    }
    .stApp {
        background: linear-gradient(to right, #74ebd5, #acb6e5);
        color: white;
    }
    .stButton>button {
        background-color: #ff4b4b;
        color: white;
        border-radius: 10px;
        padding: 10px;
    }
    .stButton>button:hover {
        background-color: #ff2e2e;
    }
    .stTitle {
        color: #ffffff;
        text-align: center;
    }
    </style>
    """,
    unsafe_allow_html=True
)


st.title("🫀 Kalp Krizi Tahmini ")
st.write("📣 Bu uygulama, sağlık verilerine dayanarak kalp krizi riskini tahmin eder.")

model = load_model()

# Kullanıcı giriş formu
st.subheader("Manuel Özellik Girişi")
age = st.slider("Yaş", 20, 120,20)
sex = st.selectbox("Cinsiyet", options=["Erkek", "Kadın"])
cp = st.selectbox("Göğüs Ağrısı Tipi", options=["Tipik Anjina", "Atipik Anjina", "Anjinal Olmayan Ağrı", "Asemptomatik Ağrılar"])
trtbps = st.number_input("İstirahat Kan Basıncı (mmHg)", min_value=80, max_value=200, value=120)
chol = st.number_input("Kolesterol (mg/dL)", min_value=100, max_value=400, value=200)
fbs = st.selectbox("Açlık Kan Şekeri > 120 mg/dL", options=["Evet", "Hayır"])
restecg = st.selectbox("Dinlenme EKG Sonucu", options=["Normal", "ST-T anormallikleri", "Sol ventrikül hipertrofisi"])
thalachh = st.number_input("Maksimum Kalp Hızı", min_value=60, max_value=220, value=150)
exng = st.selectbox("Egzersizle Ortaya Çıkan Göğüs Ağrısı(Anjina)", options=["Evet", "Hayır"])
oldpeak = st.number_input("Egzersiz ST Depresyonu", min_value=0.0, max_value=6.0, value=1.0, step=0.1)
slp = st.selectbox("Egzersiz ST Segmenti Eğimi", options=["Yükselici","Yatay","Düşüş"])
caa = st.slider("Florosopide Görülen Sağlıklı Ana Damar Sayısı ", 0, 3, 0)
thall = st.selectbox("Thall Durumu", options=["Sabit Defekt", "Normal", "Tersine Çevrilebilir Defekt"])

# Özelliklerin sayısal verilere dönüştürülmesi
sex = 1 if sex == "Erkek" else 0
cp_mapping={"Tipik Anjina":0, "Atipik Anjina":1, "Anjinal Olmayan Ağrı":2, "Asemptomatik Ağrılar":3 }
cp= cp_mapping[cp]
fbs = 1 if fbs == "Evet" else 0
exng = 0 if exng == "Evet" else 1 #ters çevirdim bunu arayüzde
restecg_mapping = {"Normal": 0, "ST-T anormallikleri": 1, "Sol ventrikül hipertrofisi": 2}
restecg = restecg_mapping[restecg]
slp_mapping = {"Yükselici": 0,"Yatay": 1,  "Düşüş": 2}
slp = slp_mapping[slp]
thall_mapping = { "Sabit Defekt":1,"Normal": 2, "Tersine Çevrilebilir Defekt": 3}
thall = thall_mapping[thall]


features = [age, sex, cp, trtbps, chol, fbs, restecg, thalachh, exng, oldpeak, slp, caa, thall]


if st.button("Tahmin Yap"):
    prediction, probability = predict_heart_attack(model, features)
    
    if prediction == 1:  # Yüksek risk
        st.error(f"Kalp krizi riski yüksek!")
    else:  # Düşük risk
            st.success(f"Kalp krizi riski düşük.")




# 🔹 **SES TANIMA VE VERİ İŞLEME**
st.subheader("🎙️ Sesli Giriş ile Tahmin")
# 🔸 Sesli giriş iptal kontrolü için session state başlat
if 'cancel_audio' not in st.session_state:
    st.session_state.cancel_audio = False

# 🔸 İptal butonu
if st.button("🛑 Girişi İptal Et"):
    st.session_state.cancel_audio = True
    st.warning("🔕 Sesli giriş iptal edildi.")
    # st.stop()

# 🔁 Eğer iptal edildiyse ve kullanıcı tekrar başlatmak isterse
if st.session_state.cancel_audio:
    if st.button("🎤 Tekrar Ses Kaydı Başlat"):
        st.session_state.cancel_audio = False
        st.rerun() #sayfa temiz biçimde yeniden başlar.


def extract_features(text):
    features = {}

    # Yaş tespiti
    age_match = re.search(r"(\d+)\s*yaş", text)
    features["age"] = int(age_match.group(1)) if age_match else 45  # Varsayılan: 45

    # Cinsiyet tespiti
    features["sex"] = 1 if "erkek" in text.lower() else 0 if "kadın" in text.lower() else 1  # Varsayılan: Erkek

    # Göğüs ağrısı tipi
    cp_mapping = {
        "tipik anjina": 0, "atipik anjina": 1, 
        "anjinal olmayan ağrı": 2, "asemptomatik": 3
    }
    features["cp"] = next((cp_mapping[key] for key in cp_mapping if key in text.lower()), 0)  # Varsayılan: 0

    # Tansiyon (Kan Basıncı)
    bp_match = re.search(r"tansiyonum\s*(\d+)", text)
    features["trtbps"] = int(bp_match.group(1)) if bp_match else 120  # Varsayılan: 120

    # Kolesterol
    chol_match = re.search(r"kolesterol\s*(\d+)", text)
    features["chol"] = int(chol_match.group(1)) if chol_match else 200  # Varsayılan: 200

    # Açlık Kan Şekeri
    features["fbs"] = 1 if "yüksek" in text.lower() else 0  # Varsayılan: 0

    # EKG Sonucu
    ecg_mapping = {
        "normal ekg": 0, "anormal ekg": 1, "hipertrofi": 2
    }
    features["restecg"] = next((ecg_mapping[key] for key in ecg_mapping if key in text.lower()), 0)  # Varsayılan: 0

    # Maksimum Kalp Hızı
    hr_match = re.search(r"kalp hızım (\d+)", text)
    features["thalachh"] = int(hr_match.group(1)) if hr_match else 150  # Varsayılan: 150

    # Egzersizle Ortaya Çıkan Göğüs Ağrısı (Anjina)
    features["exng"] = 0 if "var" in text.lower() else 1  # Varsayılan: 1

    # ST Depresyonu
    oldpeak_match = re.search(r"st depresyonu (\d+(\.\d+)?)", text)
    features["oldpeak"] = float(oldpeak_match.group(1)) if oldpeak_match else 1.0  # Varsayılan: 1.0

    # Egzersiz ST Segmenti Eğimi
    slp_mapping = {"yükselici": 0, "yatay": 1, "düşüş": 2}
    features["slp"] = next((slp_mapping[key] for key in slp_mapping if key in text.lower()), 1)  # Varsayılan: 1

    # Floroskopide Görülen Sağlıklı Ana Damar Sayısı
    caa_match = re.search(r"damar sayım (\d+)", text)
    features["caa"] = int(caa_match.group(1)) if caa_match else 0  # Varsayılan: 0

    # Thall Durumu
    thall_mapping = {"sabit": 1, "normal": 2, "tersine çevrilebilir": 3}
    features["thall"] = next((thall_mapping[key] for key in thall_mapping if key in text.lower()), 2)  # Varsayılan: 2

    # Doğru sırada değerleri döndür
    ordered_features = [
        features["age"], features["sex"], features["cp"], features["trtbps"], features["chol"],
        features["fbs"], features["restecg"], features["thalachh"], features["exng"], features["oldpeak"],
        features["slp"], features["caa"], features["thall"]
    ]
    
    return ordered_features

if st.button("🎤 Ses Kaydı Başlat"):
    if st.session_state.cancel_audio:
        st.warning("⛔ Giriş iptal edilmişti, lütfen tekrar başlatın.")
    else:
        recognizer = sr.Recognizer()
        with sr.Microphone() as source:
            st.info(
                """
                ✅ **Örnek Cümle:**  
"45 yaşındayım, cinsiyetim erkek, göğüs ağrım tipik anjina, tansiyonum 130, kolesterolüm 220, kan şekerim yüksek, EKG sonucum normal, kalp hızım 160, egzersiz ağrım yok, ST depresyonum 1.5, ST segmentim yükselici, ana damar sayım 2, thall durumum normal."

📝 **Sesli Giriş İçin Gerekli Değerler:**  

- **Yaş:** "45 yaşındayım"  
- **Cinsiyet:** "Cinsiyetim erkek" veya "Cinsiyetim kadın"  
- **Göğüs Ağrısı Tipi:** "Göğüs ağrım tipik anjina" / "Göğüs ağrım atipik anjina" / "Göğüs ağrım anjinal olmayan ağrı" / "Göğüs ağrım asemptomatik ağrılar"  
- **Tansiyon:** "Tansiyonum 130"  
- **Kolesterol:** "Kolesterolüm 220"  
- **Kan Şekeri:** "Kan şekerim yüksek" veya "Kan şekerim normal"  
- **EKG Sonucu:** "Normal ekg" / "anormal ekg" / "hipertrofi"  
- **Maksimum Kalp Hızı:** "Kalp hızım 160"  
- **Egzersiz Ağrısı:** "Egzersiz ağrım var" veya "Egzersiz ağrım yok"  
- **ST Depresyonu:** "ST depresyonum 1.5"  
- **ST Segmenti Eğimi:** "ST segmentim yükselici" / "ST segmentim yatay" / "ST segmentim düşüş"  
- **Ana Damar Sayısı:** "Ana damar sayım 2"  
- **Thall Durumu:** "Thall durumum sabit" / "Thall durumum normal" / "Thall durumum tersine çevrilebilir"
                """
            )
            audio = recognizer.listen(source)  
            
            try:
                text_input = recognizer.recognize_google(audio, language="tr-TR")
                features = extract_features(text_input)

                model = load_model()
                prediction, probability = predict_heart_attack(model, features)

                st.success(f"Algılanan Giriş: {text_input}")
                st.write("### Tespit Edilen Değerler:", features)  
                


                if prediction == 0:
                    st.success(f"💚 Tahmin: Kalp krizi riski DÜŞÜK.")
                else:
                    st.error(f"❤️ Tahmin: Kalp krizi riski YÜKSEK.")

            except sr.UnknownValueError:
                st.error("Ses anlaşılamadı, lütfen tekrar deneyin.")
            except sr.RequestError:
                st.error("Ses tanıma hizmetine erişilemiyor.")

