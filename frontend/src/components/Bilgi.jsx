import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import { InfoOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import { Dropdown, Space } from "antd";
import { useNavigate } from "react-router-dom";
import { MenuIcon } from "lucide-react";
import data from "../datas/data";

const truncateText = (text, sentenceCount = 1) => {
  const sentences = text.split(". ");
  return (
    sentences.slice(0, sentenceCount).join(". ") +
    (sentences.length > sentenceCount ? "..." : "")
  );
};

const Bilgi = () => {
  const navigate = useNavigate(); // navigate fonksiyonu ile yönlendirme yapacağız

  const items = [
    {
      key: "1",
      label: "Anasayfa",
      onClick: () => navigate("/"), // /anasayfa sayfasına yönlendir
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
      disabled: true,
    },
    {
      type: "divider",
    },
  ];

  return (
    <div
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/kalp1.jpg')" }}
    >
      {/* NAVBAR */}
            <header>
              <nav className="bg-[rgba(200,183,183,0.3)] p-4 w-full z-10">
                <div className="max-w-8xl mx-auto flex flex-wrap items-center justify-start  gap-y-2">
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
      <div className="p-6 max-w-5xl mx-auto ">
        <h1 className="text-3xl font-bold mb-6 text-center">Kalbinizin Sesi: Kalp Krizi Bilgilendirme Merkezi</h1>
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {data.map((item) => (
            <div
              key={item.id}
              className="bg-red-50 shadow-lg rounded-xl overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl"
              >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-center"
              />
              <div className="p-4">
              <h2 className="text-xl font-bold mb-2 bg-black text-white p-2 rounded transition duration-300 group-hover:scale-105">
              {item.title}
                </h2>
                <p className="text-sm text-gray-600 mb-2">{item.date}</p>
                <p className="text-gray-700 mb-4">
                  {truncateText(item.content)}
                </p>
                <Link
                  to={`/bilgilendirme/${item.id}`}
                  className="text-red-600 font-semibold hover:underline"
                >
                  Devamını Gör →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* FOOTER */}
      <footer className="w-full text-center py-2 text-sm text-gray-600 fixed bottom-0 ">
        © 2025 Kalp Krizi Risk Tahmini
      </footer>
    </div>
  );
};

export default Bilgi;
