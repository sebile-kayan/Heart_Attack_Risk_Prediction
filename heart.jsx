import React, { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Mic, HeartPulse, CheckCircle, LoaderCircle } from "lucide-react";

const HeartPredictionForm = () => {
  const [formData, setFormData] = useState({
    age: 20,
    sex: "Erkek",
    cp: "Tipik Anjina",
    trtbps: 120,
    chol: 200,
    fbs: "Evet",
    restecg: "Normal",
    thalachh: 150,
    exng: "Evet",
    oldpeak: 1.0,
    slp: "Yükselici",
    caa: 0,
    thall: "Sabit Defekt"
  });
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);

  const [isRecording, setIsRecording] = useState(false);
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recog = new SpeechRecognition();
        recog.lang = 'tr-TR';
        recog.continuous = false;
        recog.interimResults = false;
        recog.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          toast.info(`Algılanan ses: ${transcript}`);
          // Burada transcript'i kullanarak formu doldurmak mümkün
        };
        recog.onerror = (event) => toast.error(`Ses tanıma hatası: ${event.error}`);
        setRecognition(recog);
      }
    }
  }, []);

  const handleVoiceInput = () => {
    if (!recognition) {
      toast.error("Tarayıcınız sesli giriş desteklemiyor.");
      return;
    }

    if (!isRecording) {
      recognition.start();
      setIsRecording(true);
      toast("Sesli giriş başlatıldı...");
    } else {
      recognition.stop();
      setIsRecording(false);
      toast("Sesli giriş durduruldu.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const response = await axios.post("http://localhost:8000/predict", formData);
      setPrediction(response.data.prediction);
      toast.success("Tahmin başarıyla alındı!");
    } catch (error) {
      toast.error("Tahmin alınamadı. Hata: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-center text-pink-700 flex items-center justify-center gap-2">
        <HeartPulse className="text-red-500" /> Kalp Krizi Tahmini
      </h1>
      <p className="text-center text-gray-600">
        Bu uygulama, sağlık verilerine dayanarak kalp krizi riskini tahmin eder.
      </p>

      <Card className="bg-gradient-to-b from-cyan-100 to-blue-100 p-4">
        <CardContent className="space-y-4">
          <h2 className="text-lg font-semibold text-blue-800">Manuel Özellik Girişi</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="Yaş" />
            <select name="sex" value={formData.sex} onChange={handleChange} className="p-2 rounded-md">
              <option>Erkek 🙋🏻‍♂️</option>
              <option>Kadın 🙋‍♀️</option>
            </select>
            <select name="cp" value={formData.cp} onChange={handleChange} className="p-2 rounded-md">
              <option>Tipik Anjina</option>
              <option>Atipik Anjina</option>
              <option>Anjinal Olmayan Ağrı</option>
              <option>Asemptomatik Ağrılar</option>
            </select>
            <Input type="number" name="trtbps" value={formData.trtbps} onChange={handleChange} placeholder="İstirahat Kan Basıncı" />
            <Input type="number" name="chol" value={formData.chol} onChange={handleChange} placeholder="Kolesterol" />
            <select name="fbs" value={formData.fbs} onChange={handleChange} className="p-2 rounded-md">
              <option>Evet</option>
              <option>Hayır</option>
            </select>
            <select name="restecg" value={formData.restecg} onChange={handleChange} className="p-2 rounded-md">
              <option>Normal</option>
              <option>ST-T anormallikleri</option>
              <option>Sol ventrikül hipertrofisi</option>
            </select>
            <Input type="number" name="thalachh" value={formData.thalachh} onChange={handleChange} placeholder="Maksimum Kalp Hızı" />
            <select name="exng" value={formData.exng} onChange={handleChange} className="p-2 rounded-md">
              <option>Evet</option>
              <option>Hayır</option>
            </select>
            <Input type="number" name="oldpeak" step="0.1" value={formData.oldpeak} onChange={handleChange} placeholder="ST Depresyonu" />
            <select name="slp" value={formData.slp} onChange={handleChange} className="p-2 rounded-md">
              <option>Yükselici</option>
              <option>Yatay</option>
              <option>Düşüş</option>
            </select>
            <Input type="number" name="caa" value={formData.caa} onChange={handleChange} placeholder="Sağlıklı Damar Sayısı" />
            <select name="thall" value={formData.thall} onChange={handleChange} className="p-2 rounded-md">
              <option>Sabit Defekt</option>
              <option>Normal</option>
              <option>Tersine Çevrilebilir Defekt</option>
            </select>
          </div>

          <div className="flex justify-center gap-4 pt-4">
            <Button onClick={handleSubmit} disabled={loading} className="bg-pink-600 hover:bg-pink-700 text-white">
              {loading ? <LoaderCircle className="animate-spin" /> : <CheckCircle />} Tahmin Yap
            </Button>
            <Button variant="outline" onClick={handleVoiceInput} className="flex items-center gap-2">
              <Mic /> {isRecording ? "Dur" : "Sesli Giriş"}
            </Button>
          </div>

          {prediction !== null && (
            <div className="mt-4 p-4 text-center font-semibold rounded-md bg-white text-blue-700">
              Tahmin Sonucu: {prediction === 1 ? "Yüksek Risk 🚨" : "Düşük Risk ✅"}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default HeartPredictionForm;
