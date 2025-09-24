import React, { useEffect, useRef, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Dropdown, Space } from "antd";
import { MenuIcon, Heart } from "lucide-react";
import { InfoOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import data from "../datas/data";

const BilgiDetay = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const bilgi = data.find((b) => b.id === parseInt(id));
  const [liked, setLiked] = useState(false);
  const [likeCounts, setLikeCounts] = useState({});
  const [isSpeaking, setIsSpeaking] = useState(false);
  const synthRef = useRef(window.speechSynthesis);
  const utteranceRef = useRef(null);

  // Kullanıcıya özel ID oluştur ve beğeni verisini localStorage'tan çek
  useEffect(() => {
    let anonId = localStorage.getItem("anonUserId");
    if (!anonId) {
      anonId = `user_${Date.now()}`;
      localStorage.setItem("anonUserId", anonId);
    }

    const storedLike = localStorage.getItem(`like_${anonId}_${id}`);
    setLiked(storedLike === "true");

    // Toplam beğeni sayısını hesapla
    const allKeys = Object.keys(localStorage);
    const likeCount = allKeys.filter(
      (key) =>
        key.startsWith("like_") &&
        key.endsWith(`_${id}`) &&
        localStorage.getItem(key) === "true"
    ).length;
    setLikeCounts((prev) => ({ ...prev, [id]: likeCount }));

    return () => {
      synthRef.current.cancel();
    };
  }, [id]);

  // Beğeni butonuna tıklanırsa her kişisel tarayıcı için özel id tutar kişiye özeldir
  const toggleLike = () => {
    const anonId = localStorage.getItem("anonUserId");
    const newLike = !liked;
    setLiked(newLike);
    localStorage.setItem(`like_${anonId}_${id}`, newLike);

  //Toplam beğeni sayısını tutar.
    const allKeys = Object.keys(localStorage);
    const likeCount = allKeys.filter(
      (key) =>
        key.startsWith("like_") &&
        key.endsWith(`_${id}`) &&
        localStorage.getItem(key) === "true"
    ).length;
    setLikeCounts((prev) => ({ ...prev, [id]: likeCount }));
  };

  // Metni sesli oku/durdur
  const toggleSpeech = () => {
    if (!isSpeaking) {
      const utterance = new SpeechSynthesisUtterance(
        `${bilgi.title}. ${bilgi.content}`
      );
      utteranceRef.current = utterance;
      synthRef.current.speak(utterance);
      setIsSpeaking(true);

      utterance.onend = () => {
        setIsSpeaking(false);
      };
    } else {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  // Herhangi bir durumda sesli okuma durdurulsun (video oynatıldığında veya sayfa değiştiğinde)
  const stopSpeech = () => {
    synthRef.current.cancel();
    setIsSpeaking(false);
  };

  if (!bilgi) {
    return <p className="text-center mt-10">Bilgi bulunamadı.</p>;
  }

  const items = [
    {
      key: "1",
      label: "Anasayfa",
      onClick: () => navigate("/"),
    },
    {
      key: "2",
      label: "Tahmin Yap",
      icon: <QuestionCircleOutlined />,
      onClick: () => navigate("/tahmin"),
    },
    {
      key: "3",
      label: "Bilgilendirme",
      icon: <InfoOutlined />,
      onClick: () => navigate("/bilgilendirme"),
    },
    {
      type: "divider",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col font-[Segoe_UI] " >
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

      <main className="flex-grow max-w-3xl mx-auto p-6 bg-gray-200 rounded-lg mt-6 shadow-md">
        <img
          src={bilgi.image}
          alt={bilgi.title}
          className="w-full h-72 rounded-xl mb-6 shadow-sm"
        />
        <h1 className="text-3xl font-bold text-[#222] mb-3">{bilgi.title}</h1>
        <p className="text-sm text-gray-500 mb-4 italic">{bilgi.date}</p>
        <p className="text-gray-800 text-lg leading-relaxed mb-6 whitespace-pre-line">
          {bilgi.content}
        </p>

        {bilgi.videoUrl && (
          <div
            className="w-full aspect-video mb-8 rounded-xl overflow-hidden shadow-lg"
            onClick={stopSpeech} // Videoya tıklanınca sesli okuma dursun
          >
            <iframe
              className="w-full h-full"
              src={bilgi.videoUrl}
              title="Bilgilendirme Videosu"
              onLoad={stopSpeech} // Sayfa yüklendiğinde de durdurmak için
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            ></iframe>
          </div>
        )}

        <div className="flex flex-col items-center gap-4 mt-8">
          <button
            onClick={toggleSpeech}
            className={`px-6 py-2 rounded-full text-white font-semibold transition duration-300 shadow-md ${
              isSpeaking
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isSpeaking ? "Okumayı Durdur" : "Metni Sesli Oku"}
          </button>

          <button
            onClick={toggleLike}
            className={`flex items-center gap-2 px-6 py-2 rounded-full transition duration-300 shadow-md text-white font-semibold ${
              liked
                ? "bg-pink-600 hover:bg-pink-700"
                : "bg-gray-400 hover:bg-gray-500"
            }`}
          >
            <Heart
              className={`w-5 h-5 ${liked ? "fill-white" : "fill-none"}`}
            />
            {liked ? "Beğenildi" : "Beğen"}
          </button>

          {/* Toplam beğeni sayısını göster */}
          <p className="text-sm text-gray-600 italic">
            Toplam Beğeni Sayısı: {likeCounts[id] || 0}
          </p>

          <Link
            to="/bilgilendirme"
            className="inline-block mt-4 bg-red-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            ← Geri Dön
          </Link>
        </div>
      </main>

      <footer className="w-full text-center py-3 text-sm text-gray-600 mt-6">
        © 2025 Kalp Krizi Risk Tahmini
      </footer>
    </div>
  );
};

export default BilgiDetay;
