import { Link } from "react-router-dom";
import "../App.css";
import { InfoOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import { Dropdown, Space } from "antd";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { MenuIcon } from "lucide-react";
import TestModal from "./TestModal";

export default function HomePage() {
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
  const [hayir, sethayir] = useState(false);
  const [showModal, setShowModal] = useState(false);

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

      {/* ANA GÖVDE */}
      <main className="flex justify-center items-center py-16 pt-[70px] px-4">
        <div className="w-full max-w-[700px] p-6 bg-white/55  rounded-[15px] shadow-[0_8px_20px_rgba(0,0,0,0.2)] text-center font-[Segoe_UI] transition-all duration-400 overflow-auto">
          <header className="mb-4">
            <h1 className="text-[clamp(1.5rem,5vw,3rem)] text-[#b30000] mb-4 font-bold">
              "Erken Teşhis Yapmak Bizim Elimizde"
            </h1>
            <p className="text-[clamp(1rem,2.5vw,1.2rem)] leading-relaxed text-[#201e1e] font-medium">
              Kalp krizi dünya genelinde milyonlarca kişinin hayatını
              kaybetmesine neden oluyor. Erken tahmin ve bilinçli yaşam ile bunu
              önlemek mümkün!
            </p>
          </header>

          <p className="mt-8 font-bold text-[#d00000] text-[clamp(1rem,2.5vw,1.2rem)]">
            Her yıl 17.9 milyon insan kalp ve damar hastalıkları nedeniyle
            hayatını kaybediyor.
          </p>

          <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-4">
            <Link to="/tahmin" className="w-full md:w-auto">
              <button className="w-full md:w-auto px-6 py-3 text-[1rem] rounded-full font-bold cursor-pointer transition-all bg-[#ed6767] text-[#333] hover:bg-[#ad3e3e]">
                Tahmin Yap
              </button>
            </Link>
            <Link to="/bilgilendirme" className="w-full md:w-auto">
              <button className="w-full md:w-auto px-6 py-3 text-[1rem] rounded-full font-bold cursor-pointer transition-all bg-[#d2c4c4] text-[#333] hover:bg-[#838181]">
                Bilgilendirme
              </button>
            </Link>
          </div>
        </div>
      </main>

      {/* Bilgilendirme Kutuları Bölümü */}
      <section className="w-full py-10 bg-[#f5dcdc] flex flex-col items-center">
-        <div className="flex flex-wrap justify-center gap-9 max-w-6xl px-4">
          <Link to="/bilgilendirme">
            <div className="w-[300px] h-[250px] bg-white shadow-lg rounded-xl p-5 text-center hover:scale-105 hover:shadow-xl transition duration-300 cursor-pointer flex flex-col justify-center items-center">
              {/* <img
              src="/interim.png"
              alt="Kalbinizi Dinleyin"
              className="mx-auto w-16 h-16 mb-4"
            /> */}
              <h3 className="text-lg font-semibold  text-[#a40000]">
                Kalbinizi Dinleyin
              </h3>
              <p className="text-xl text-gray-700 mt-2">
                Kalp krizi hakkında bilmeniz gereken en temel bilgiler için
                tıklayınız.
              </p>
            </div>{" "}
          </Link>

          <div className="w-[300px] h-[250px] bg-white shadow-lg rounded-xl p-5 text-center  hover:scale-105 hover:shadow-xl transition duration-300 cursor-pointer flex flex-col justify-center items-center ">
            <h3 className="text-xl font-semibold text-[#a40000]">
              Kalp Krizi Riskini Öğrenmek İster Misin?
            </h3>
            <div className="flex justify-center gap-5 mt-4">
              <Link
                to="/tahmin"
                className="px-6 py-2 bg-red-600 text-white rounded font-semibold hover:bg-red-700 transition"
              >
                EVET
              </Link>
              <button
                onClick={() => sethayir(true)}
                className="px-6 py-2 border border-red-600 text-red-600 rounded font-semibold hover:bg-red-100 transition"
              >
                HAYIR
              </button>
            </div>

            {hayir && (
              <p className="mt-6 text-red-700 font-medium">
                UYARI: Erken teşhisin hayat kurtardığını unuttun mu?
              </p>
            )}
          </div>

          <div
            className="w-[300px] h-[250px] bg-white shadow-lg rounded-xl p-5 text-center hover:scale-105 hover:shadow-xl transition duration-300 cursor-pointer flex flex-col justify-center items-center"
            onClick={() => setShowModal(true)}
          >
            <h3 className="text-xl font-semibold text-[#a40000]">
              Kalp Krizi Hakkında Ne Kadar Bilgilisin Testi 
            </h3>
            <p className="text-xl text-blue-900 mt-2">Tıklayınız.</p>
          </div>
          {showModal && <TestModal onClose={() => setShowModal(false)} />}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full text-center py-2 text-sm text-gray-600 fixed bottom-0 ">
        © 2025 Kalp Krizi Risk Tahmini
      </footer>
    </div>
  );
}
