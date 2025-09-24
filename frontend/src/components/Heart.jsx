import React, { useState, useEffect } from "react";
import {
  Select,
  Button,
  InputNumber,
  Slider,
  Carousel,
  Card,
  Modal,
} from "antd";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import "../App.css";
import { InfoOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import { Dropdown, Space } from "antd";
import { useNavigate } from "react-router-dom";
import { MenuIcon } from "lucide-react";
const { Option } = Select;
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import axios from "axios";

const Heart = () => {
  const navigate = useNavigate(); // navigate fonksiyonu ile yönlendirme yapacağız
  const items = [
    {
      key: "1",
      label: "Anasayfa",
      disabled: true,
    },
    {
      type: "divider",
    },
    {
      key: "2",
      label: "Tahmin Yap",
      icon: <QuestionCircleOutlined />,
      onClick: () => navigate("/tahmin"), // /tahmin sayfasına yönlendir
    },
    {
      key: "3",
      label: "Bilgilendirme",
      icon: <InfoOutlined />,
      onClick: () => navigate("/bilgilendirme"),
    },
  ];
  const [result, setResult] = useState(null);

  const [inputs, setInputs] = useState({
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
    thall: "Sabit Defekt",
  });

  const getTrackColor = (value) => {
    //caa değer girişindeki renklendirme
    if (value === 0 || value === 1) return "#ff3030"; // Kırmızı (0)
    if (value === 2) return "#ff8c00"; // Turuncu (1 ve 2)
    if (value === 3) return "#00ff7f"; // Yeşil (3)
  };

  //YORUM YAPMA İÇİN
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [message, setMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Yorumları localStorage'dan al
  useEffect(() => {
    const stored = localStorage.getItem("comments");
    const storedComments = stored ? JSON.parse(stored) : [];
    setComments(storedComments);
  }, []);

  // Yorum Ekleme fonksiyonu
  const handleComment = (e) => {
    e.preventDefault();
    if (!name || !surname || !message) return;

    const newComment = {
      name,
      surname,
      message,
      date: new Date().toLocaleString(),
    };
    const updatedComments = [newComment, ...comments];

    setComments(updatedComments);
    localStorage.setItem("comments", JSON.stringify(updatedComments));
    //Yorum gönderildiğinde modalı kapat
    setIsOpen(false);

    // Formu temizle
    setName("");
    setSurname("");
    setMessage("");
  };

  //APİ BAĞLAMAK İÇİN
  const handleChange = (name, value) => {
    setInputs({ ...inputs, [name]: value });
  };

  const handleSubmit = async () => {
    const formattedData = {
      ...inputs,
      sex: inputs.sex === "Erkek" ? 1 : 0,
      fbs: inputs.fbs === "Evet" ? 1 : 0,
      exng: inputs.exng === "Evet" ? 0 : 1,
      cp: {
        "Tipik Anjina": 0,
        "Atipik Anjina": 1,
        "Anjinal Olmayan Ağrı": 2,
        "Asemptomatik Ağrılar": 3,
      }[inputs.cp],
      restecg: {
        Normal: 0,
        "ST-T anormallikleri": 1,
        "Sol ventrikül hipertrofisi": 2,
      }[inputs.restecg],
      slp: { Yükselici: 0, Yatay: 1, Düşüş: 2 }[inputs.slp],
      thall: { "Sabit Defekt": 1, Normal: 2, "Tersine Çevrilebilir Defekt": 3 }[
        inputs.thall
      ],
    };

    try {
      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formattedData),
      });

      const data = await response.json();
      setResult({
        prediction:
          data.prediction === 1
            ? "❤️ Kalp krizi riski YÜKSEK!"
            : "💚 Kalp krizi riski DÜŞÜK",
        // probability: data.probability.toFixed(2),
      });
    } catch (error) {
      console.error("API isteği başarısız oldu:", error);
    }
    // console.log("React'ten Gönderilen Veri:", JSON.stringify(formattedData, null, 2));
  };

  //OPENAİ KISMI

  //SESLİ APİ BAĞLAMA

  const [recording, setRecording] = useState(false);
  const [voiceResult, setVoiceResult] = useState(null); // <-- DEĞİŞTİ
  const [error, setError] = useState("");

  const handleRecord = async () => {
    setRecording(true);
    setVoiceResult(null);
    setError("");

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/api/speech-to-text"
      );
      setVoiceResult(response.data); // <-- DEĞİŞTİ
    } catch (err) {
      setError(err.response?.data?.error || "Bilinmeyen hata");
    } finally {
      setRecording(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-[Segoe_UI]">
      {/* NAVBAR */}
      <header>
        <nav className="bg-[rgba(200,183,183,0.3)] p-4 w-full z-10">
          <div className="max-w-8xl mx-auto flex flex-wrap items-center justify-start gap-y-2">
            {/* Sol Logo */}
            <div className="text-xl font-semibold mr-80">
              <Link
                to="/"
                className="text-red-600 font-bold hover:text-red-500 whitespace-nowrap "
              >
                KALP KRİZİ RİSK TAHMİNİ
              </Link>
            </div>

            {/* Orta Linkler */}
            <div className="flex  flex-wrap items-center justify-center gap-15">
              <Link
                to="/"
                className="text-[#181313] font-bold hover:text-[#b30000] whitespace-nowrap"
              >
                Anasayfa
              </Link>
              <Link
                to="/tahmin"
                className="text-[#181313] font-bold hover:text-[#b30000] whitespace-nowrap"
              >
                Tahmin Yap
              </Link>
              <Link
                to="/bilgilendirme"
                className="text-[#181313] font-bold hover:text-[#b30000] whitespace-nowrap"
              >
                Bilgilendirme
              </Link>
            </div>

            {/* Sağ Dropdown */}
            <Dropdown menu={{ items }}>
              <a
                onClick={(e) => e.preventDefault()}
                className=" ml-auto inline-block px-4 py-2 rounded-xl border-2 border-[#f44c2a] bg-[#f8e4db] text-[#874d00] font-semibold shadow-md hover:bg-[#ffb3a7] hover:border-[#f33417] hover:shadow-lg transition-all duration-300 cursor-pointer whitespace-nowrap"
              >
                <Space>
                  İÇERİK
                  <MenuIcon className="w-6 h-6" />
                </Space>
              </a>
            </Dropdown>
          </div>
        </nav>
      </header>
      <div>
        <div className="flex gap-30 px-6 py-6 justify-center">
          <div className="w-1/3 bg-white/40 rounded-xl shadow-lg p-8">
            <div className="space-y-4">
              <label className="block font-medium">Yaş:</label>
              <Slider
                min={20}
                max={120}
                name="age"
                value={inputs.age}
                onChange={(value) => handleChange("age", value)}
              />

              <label className="block font-medium">Cinsiyet</label>
              <Select
                name="sex"
                value={inputs.sex}
                onChange={(value) => handleChange("sex", value)}
                className="w-full"
              >
                <Option value="Erkek">Erkek</Option>
                <Option value="Kadın">Kadın</Option>
              </Select>

              <label className="block font-medium">Göğüs Ağrısı Tipi</label>
              <Select
                name="cp"
                value={inputs.cp}
                onChange={(value) => handleChange("cp", value)}
                className="w-full"
              >
                <Option value="Tipik Anjina">Tipik Anjina</Option>
                <Option value="Atipik Anjina">Atipik Anjina</Option>
                <Option value="Anjinal Olmayan Ağrı">
                  Anjinal Olmayan Ağrı
                </Option>
                <Option value="Asemptomatik Ağrılar">
                  Asemptomatik Ağrılar
                </Option>
              </Select>

              <label className="block font-medium">
                İstirahat Kan Basıncı(mmHg)
              </label>
              <InputNumber
                name="trtbps"
                value={inputs.trtbps}
                onChange={(value) => handleChange("trtbps", value)}
                min={80}
                max={200}
                className="w-full"
              />

              <label className="block font-medium">Kolesterol (mg/dL)</label>
              <InputNumber
                name="chol"
                value={inputs.chol}
                onChange={(value) => handleChange("chol", value)}
                min={100}
                max={400}
                className="w-full"
              />

              <label className="block font-medium">
                Açlık Kan Şekeri 120'den Büyük Mü
              </label>
              <Select
                name="fbs"
                value={inputs.fbs}
                onChange={(value) => handleChange("fbs", value)}
                className="w-full"
              >
                <Option value="Evet">Evet</Option>
                <Option value="Hayır">Hayır</Option>
              </Select>

              <label className="block font-medium"> Dinlenme EKG Sonucu</label>
              <Select
                name="restecg"
                value={inputs.restecg}
                onChange={(value) => handleChange("restecg", value)}
                className="w-full"
              >
                <Option value="Normal">Normal</Option>
                <Option value="ST-T anormallikleri">ST-T anormallikleri</Option>
                <Option value="Sol ventrikül hipertrofisi">
                  Sol ventrikül hipertrofisi
                </Option>
              </Select>

              <label className="block font-medium">Maksimum Kalp Hızı</label>
              <InputNumber
                name="thalachh"
                value={inputs.thalachh}
                onChange={(value) => handleChange("thalachh", value)}
                min={60}
                max={220}
                className="w-full"
              />

              <label className="block font-medium">
                Egzersizle Ortaya Çıkan Göğüs Ağrısı (Anjina)
              </label>
              <Select
                name="exng"
                value={inputs.exng}
                onChange={(value) => handleChange("exng", value)}
                className="w-full"
              >
                <Option value="Evet">Evet</Option>
                <Option value="Hayır">Hayır</Option>
              </Select>

              <label className="block font-medium">
                Egzersiz ST Depresyonu
              </label>
              <InputNumber
                name="oldpeak"
                value={inputs.oldpeak}
                onChange={(value) => handleChange("oldpeak", value)}
                min={0.0}
                max={6.0}
                step={0.1}
                className="w-full"
              />

              <label className="block font-medium">
                Egzersiz ST Segmenti Eğimi
              </label>
              <Select
                name="slp"
                value={inputs.slp}
                onChange={(value) => handleChange("slp", value)}
                className="w-full"
              >
                <Option value="Yükselici">Yükselici</Option>
                <Option value="Yatay">Yatay</Option>
                <Option value="Düşüş">Düşüş</Option>
              </Select>

              <label className="block font-medium">
                Sağlıklı Ana Damar Sayısı
              </label>
              <Slider
                min={0}
                max={3}
                step={1}
                value={inputs.caa}
                onChange={(value) => handleChange("caa", value)}
                trackStyle={{ backgroundColor: getTrackColor(inputs.caa) }} // Dinamik renk
                handleStyle={{
                  borderColor: getTrackColor(inputs.caa),
                  backgroundColor: getTrackColor(inputs.caa),
                }} // Sap rengi de değişsin
                className="w-full"
              />

              <label className="block font-medium">Thall Durumu</label>
              <Select
                name="thall"
                value={inputs.thall}
                onChange={(value) => handleChange("thall", value)}
                className="w-full"
              >
                <Option value="Sabit Defekt">Sabit Defekt</Option>
                <Option value="Normal">Normal</Option>
                <Option value="Tersine Çevrilebilir Defekt">
                  Tersine Çevrilebilir Defekt
                </Option>
              </Select>

              <Button
                type="primary"
                onClick={handleSubmit}
                className="w-full mt-4"
              >
                Tahmin Yap
              </Button>
              {result && (
                <div className="mt-6 p-4 bg-blue-300 rounded-lg text-center ">
                  <h3 className="text-xl font-bold text-red-600">
                    Tahmin Sonucu:
                  </h3>
                  <p className="text-lg">{result.prediction}</p>
                  {/* <p className="text-md">İhtimal: {result.probability}</p> */}
                </div>
              )}
            </div>

            <div className="max-w-lg mx-auto p-6">
              <h2 className="text-xl font-bold text-center mb-4">Yorumlar</h2>
              {/* Yorum ekleme butonu */}
              <button
                className="bg-blue-400 text-white ml-36   py-2 px-4 rounded-md hover:bg-blue-300 transition "
                onClick={() => setIsOpen(true)}
              >
                Yorum Yap
              </button>

              {/* Animasyonlu Modal */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.div
                      className="bg-white p-6 rounded-lg shadow-lg w-96"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-lg font-semibold mb-4">
                        Yorumunuzu Yazın
                      </h3>
                      <form onSubmit={handleComment} className="space-y-4">
                        <input
                          type="text"
                          placeholder="Adınız"
                          className="w-full px-4 py-2 border rounded-md bg-gray-400"
                          value={name}
                          maxLength={25} // Maksimum 25 karakter sınırı
                          onChange={(e) => setName(e.target.value)}
                        />
                        <input
                          type="text"
                          placeholder="Soyadınız"
                          className="w-full px-4 py-2 border rounded-md bg-gray-400"
                          value={surname}
                          maxLength={25} // Maksimum 25 karakter sınırı
                          onChange={(e) => setSurname(e.target.value)}
                        />
                        <textarea
                          placeholder="Yorumunuz..."
                          className="w-full px-4 py-2 border rounded-md bg-gray-400"
                          value={message}
                          maxLength={350} // Maksimum 350 karakter sınırı
                          onChange={(e) => setMessage(e.target.value)}
                        />
                        <div className="flex justify-between">
                          <button
                            className="bg-red-400 text-white py-2 px-4 rounded-md"
                            onClick={() => setIsOpen(false)}
                          >
                            Kapat
                          </button>
                          <button
                            className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition"
                            onClick={() => {
                              if (
                                !name.trim() ||
                                !surname.trim() ||
                                !message.trim()
                              ) {
                                alert("⚠️ Lütfen tüm alanları doldurun!");
                                return; // 🚨 Burada işlem duruyor!
                              }
                              handleComment();
                            }}
                          >
                            Gönder
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Yorumları Listeleme */}
              <div className="mt-6">
                {!isOpen && comments.length > 0 ? (
                  <Carousel autoplay className="max-w-2xl mx-auto">
                    {comments.map((comment, index) => (
                      <Card
                        key={index}
                        title={
                          <div className="flex shadow-lg justify-between text-sl font-semibold text-gray-800 ">
                            <span>
                              {comment.name} {comment.surname}
                            </span>
                            <span className="text-gray-600">
                              {comment.date}
                            </span>
                          </div>
                        }
                        className="shadow-lg bg-[#9f8e8d] rounded-lg p-4 mb-4"
                      >
                        <p className="text-sm">{comment.Date}</p>
                        <p className="mt-2 text-sm font-semibold text-gray-700">
                          {comment.message}
                        </p>
                        <button
                          className="absolute bottom-4 right-4  text-white px-4 py-2 rounded-md hover:bg-gray-400 transition"
                          onClick={() => setIsModalOpen(true)}
                        >
                          Tümünü Gör
                        </button>
                      </Card>
                    ))}
                  </Carousel>
                ) : !isOpen &&(
                  <p className="text-gray-800">Henüz yorum yok.</p>
                )}
                <div>
                  {/* Kaydırmalı Modal */}
                  <Modal
                    title={
                      <h2 className="text-2xl font-bold text-gray-800">
                        📝 Tüm Yorumlar
                      </h2>
                    }
                    open={isModalOpen}
                    onCancel={() => setIsModalOpen(false)}
                    footer={<div className="text-center"></div>}
                    className="rounded-xl shadow-lg"
                  >
                    <div className="max-h-[500px] overflow-y-auto">
                      {comments.map((comment, index) => (
                        <Card
                          key={index}
                          className={`shadow-lg rounded-lg p-4 text-gray-800 transition hover:scale-105 ${
                            index % 2 === 0
                              ? "bg-blue-100 border-blue-400"
                              : "bg-purple-100 border-purple-400"
                          }`}
                          title={
                            <div className="flex justify-between items-center text-lg font-semibold text-gray-900">
                              <span>
                                👩🏼‍💻 {comment.name} {comment.surname}
                              </span>
                              <span className="text-gray-600">
                                {comment.date}
                              </span>
                            </div>
                          }
                        >
                          <p className="text-gray-800  text-sm  ">
                            {comment.message}
                          </p>
                        </Card>
                      ))}
                    </div>
                  </Modal>
                </div>
              </div>
            </div>
          </div>
          {/* SAĞ TARAF: Sesli Tahmin */}
          <div className="w-1/3 h-1/2 mt-50 flex flex-col items-center justify-center bg-sky-100/90   ring-blue-200 p-4 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl">
            <h1 className="text-2xl font-bold mb-4 text-black textcenter">
              🎙️ SESLİ TAHMİN İLE DEĞERLERİNİZİ GİRİNİZ.
            </h1>

            <button
              onClick={handleRecord}
              disabled={recording}
              className="bg-red-500 text-white px-6 py-3 mb-4 rounded-xl shadow hover:bg-red-600 transition"
            >
              {recording ? "Kaydediliyor..." : "🎤 Ses Kaydı Başlat"}
            </button>
            <div className="ring-blue-200">
              <p className="text-black font-bold ">
                🫀Lütfen verileri aşağıdaki örneğe benzer şekilde tek cümlede
                giriniz:
                <br />
                <br />
                ✔️....... yaşındayım,
                <br />
                ✔️Cinsiyetim kadın/ erkek
                <br />
                ✔️Göğüs ağrım tipik anjina/ atipik anjina/anjinal olmayan ağrı/
                asemptomatik
                <br />
                ✔️Tansiyonum .....,
                <br />
                ✔️Kolesterolüm ......
                <br />
                ✔️Şekerim çok/ az
                <br />
                ✔️EKG normal ekg/ anormal ekg/ hipertrofi
                <br />
                ✔️Kalp hızım .....
                <br />
                ✔️Anjina var/ yok
                <br />
                ✔️ST depresyonu ..... (örnek: 2.3)
                <br />
                ✔️ST segmenti yükselici/ yatay/ düşüş
                <br />
                ✔️Damar sayım 0/ 1/ 2/ 3
                <br />
                ✔️Sabit/ Normal/ Tersine çevrilebilir”
                <br />
                <br />
                Bu bilgilerden yaş, cinsiyet, göğüs ağrısı tipi, tansiyon,
                kolesterol, şeker durumu, EKG, kalp hızı, anjina durumu, ST
                depresyonu, efor eğrisi tipi, sağlıklı damar sayısı ve thallium
                sonucu otomatik olarak çıkartılır.
              </p>
            </div>

            {error && <div className="mt-4 text-red-700">{error}</div>}

            {voiceResult && (
              <div className=" bg-blue-00 p-4 mt-6 rounded-xl  shadow-2xl  w-full">
                <p className=" text-red-800 font-bold">🗣️ Algılanan Metin:</p>
                <p className="mb-2 text-black">{voiceResult.text}</p>
                <p className="font-bold text-red-800">
                  📊 Tespit Edilen Özellikler:
                </p>
                <pre className="bg-indigo-300  p-2 rounded">
                  {JSON.stringify(voiceResult.features, null, 2)}
                </pre>
                <div className="mt-4">
                  {voiceResult.prediction === 0 ? (
                    <p className="text-green-600 font-bold">
                      💚 Kalp krizi riski DÜŞÜK
                    </p>
                  ) : (
                    <p className="text-red-600 font-bold">
                      ❤️ Kalp krizi riski YÜKSEK
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* FOOTER */}
        <footer className="w-full text-center py-2 text-sm text-gray-600 fixed bottom-0  h-auto overflow-hidden">
          © 2025 Kalp Krizi Risk Tahmini
        </footer>
      </div>
    </div>
  );
};

export default Heart;
