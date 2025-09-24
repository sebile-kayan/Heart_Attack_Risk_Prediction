import React, { useState, useEffect } from "react";

const nowquestions = [
  {
    nowquestion: "Kalp krizi nedir?",
    options: [
      "Beyin hasarı",
      "Kalp kasına oksijen gitmemesi",
      "Akciğer çökmesi",
      "Mide ağrısı",
    ],
    answer: 1,
  },
  {
    nowquestion: "Kalp krizi belirtilerinden biri nedir?",
    options: ["Saç dökülmesi", "Göğüs ağrısı", "Diz ağrısı", "Hapşırma"],
    answer: 1,
  },
  {
    nowquestion: "Kalp krizinde ilk yapılması gereken nedir?",
    options: ["Uyumak", "Yemek yemek", "112'yi aramak", "Su içmek"],
    answer: 2,
  },
  {
    nowquestion: "Hangi durum kalp krizi riskini artırmaz?",
    options: ["Sigara", "Spor yapmak", "Yüksek kolesterol", "Stres"],
    answer: 1,
  },
  {
    nowquestion: "Kalp krizi sırasında nefes alıp verme nasıl olur?",
    options: ["Normal", "Yavaş", "Hızlı ve yüzeysel", "Derin"],
    answer: 2,
  },
  {
    nowquestion: "Kalp krizi sonrası hangi test yapılmaz?",
    options: ["EKG", "Kan testi", "MR", "Tansiyon ölçümü"],
    answer: 2,
  },
  {
    nowquestion: "Kalp krizi riskini artıran faktörlerden biri nedir?",
    options: [
      "Düzenli egzersiz",
      "Sigara içmek",
      "Dengeli beslenme",
      "Yeterli uyku",
    ],
    answer: 1,
  },
  {
    nowquestion: "Kalp krizi genellikle hangi yaşlarda daha yaygındır?",
    options: ["20-30", "30-40", "50-60", "70-80"],
    answer: 2,
  },
  {
    nowquestion: "Göğüs ağrısı kalp krizi belirtisi olabilir mi?",
    options: ["Evet", "Hayır", "Bazen", "Nadiren"],
    answer: 0,
  },
  {
    nowquestion: "Kalp krizi sırasında ağrı genellikle nerede hissedilir?",
    options: ["Sırt", "Karın", "Göğüs", "Bacak"],
    answer: 2,
  },
  {
    nowquestion: "Kalp krizi geçiren kişiye ne yapılmalıdır?",
    options: [
      "Hemen yürütülmeli",
      "Dinlenmeye bırakılmalı",
      "Hemen 112 aranmalı",
      "Aç bırakılmalı",
    ],
    answer: 2,
  },
  {
    nowquestion: "Kalp krizinden korunmak için ne yapılmalı?",
    options: [
      "Sigara içilmeli",
      "Düzenli spor yapılmalı",
      "Yüksek kolesterol tüketilmeli",
      "Stres artırılmalı",
    ],
    answer: 1,
  },
  {
    nowquestion: "Kalp krizi belirtileri arasında olmayan nedir?",
    options: [
      "Baş dönmesi",
      "Aşırı halsizlik",
      "Burun kanaması",
      "Nefes darlığı",
    ],
    answer: 2,
  },
  {
    nowquestion: "Kalp krizinde hangi durum acil yardım gerektirir?",
    options: [
      "Hafif baş ağrısı",
      "Göğüs ağrısı ve nefes darlığı",
      "Uykusuzluk",
      "Karın ağrısı",
    ],
    answer: 1,
  },
  {
    nowquestion: "Kalp krizi sonrası hangi yaşam tarzı değişikliği önemlidir?",
    options: [
      "Sigara bırakmak",
      "Daha fazla tuz tüketmek",
      "Az uyumak",
      "Hareketsiz kalmak",
    ],
    answer: 0,
  },
  {
    nowquestion: "Kalp krizi genetik bir hastalık mıdır?",
    options: [
      "Tamamen",
      "Hiçbir şekilde",
      "Kısmen etkili olabilir",
      "Sadece yaşa bağlıdır",
    ],
    answer: 2,
  },
  {
    nowquestion: "Kalp krizi riskini artıran yüksek tansiyon nedir?",
    options: [
      "Kan basıncının normalden yüksek olması",
      "Kan şekeri yüksekliği",
      "Düşük kolesterol",
      "Yüksek kalp atış hızı",
    ],
    answer: 0,
  },
  {
    nowquestion: "Kalp krizinde acil olarak yapılmaması gereken nedir?",
    options: ["112'yi aramak", "Dinlenmek", "Koşmak", "İlaç kullanmak"],
    answer: 2,
  },
  {
    nowquestion: "Kalp krizinin en yaygın nedeni nedir?",
    options: [
      "Damar tıkanıklığı",
      "Böbrek yetmezliği",
      "Akciğer hastalığı",
      "Karaciğer yağlanması",
    ],
    answer: 0,
  },
  {
    nowquestion: "Kalp krizinin önlenmesinde hangi beslenme tarzı faydalıdır?",
    options: [
      "Doymuş yağlı yiyecekler",
      "Sebze ve meyve ağırlıklı beslenme",
      "Aşırı tuzlu yiyecekler",
      "Hazır gıdalar",
    ],
    answer: 1,
  },

  {
    nowquestion: "Kalp krizi geçiren bir kişi bayıldıysa ilk ne yapılmalı?",
    options: [
      "Yüzüne su serpmek",
      "Yalnız bırakmak",
      "112’yi arayıp yardım çağırmak",
      "Odasına götürmek",
    ],
    answer: 2,
  },
  {
    nowquestion: "Kalp krizi geçiren biri konuşamıyorsa ne anlamına gelir?",
    options: [
      "Sinirlenmiştir",
      "Kalp durmasına yaklaşmış olabilir",
      "Dili dönmüyordur",
      "Dikkati dağılmıştır",
    ],
    answer: 1,
  },
  {
    nowquestion: "Kalp krizi sırasında ağrı kolun neresine vurabilir?",
    options: ["Sol kola", "Sağ ayağa", "Enseye", "Sağ ele"],
    answer: 0,
  },
  {
    nowquestion: "Kalp krizi geçiren birinin ilk şikayetlerinden biri nedir?",
    options: ["Göğüste sıkışma", "Burun akıntısı", "Kulak ağrısı", "Diz ağrısı"],
    answer: 0,
  },
  {
    nowquestion: "Kalp krizinde hangi pozisyon tercih edilmelidir?",
    options: [
      "Yüzüstü yatırılmalı.",
      "Yarı oturur pozisyon verilmeli.",
      "Koşması sağlanmalı.",
      "Ayakta tutulmalı.",
    ],
    answer: 1,
  },
  {
    nowquestion: "Kalp krizi geçiren biri konuşabiliyorsa ne yapılmalı?",
    options: [
      "Hemen yürütülmeli",
      "Dinlenmesi sağlanmalı ve 112 aranmalı",
      "Yemek yemesi istenmeli",
      "Uyuması beklenmeli",
    ],
    answer: 1,
  },
  {
    nowquestion: "Kalp krizi belirtileri başladıysa ilk 5 dakika neden önemlidir?",
    options: [
      "Ağrının geçmesi için",
      "Kalbin tamamen durmasını önlemek için",
      "Daha rahat nefes almak için",
      "Terlemeyi azaltmak için",
    ],
    answer: 1,
  },
  {
    nowquestion: "Kalp krizi geçiren biri ilaç kullanıyorsa ne yapılmalı?",
    options: [
      "Kendi ilacını içip geçmesini beklemeli",
      "Doktor önerisi olmadan ilaç verilmemeli",
      "Komşudan ilaç alınmalı",
      "İlacın dozunu artırmalı",
    ],
    answer: 1,
  },
  {
    nowquestion: "Kalp krizi geçiren bir kişiye neden yemek verilmemelidir?",
    options: [
      "Yemek boğazına kaçabilir",
      "Canı istemez",
      "Zaten tok olabilir",
      "Yemek kriz geçirene iyi gelir",
    ],
    answer: 0,
  },
  {
    nowquestion: "Aşağıdakilerden hangisi kalp krizine karşı alınacak doğru bir önlemdir?",
    options: [
      "Her gün yürüyüş yapmak",
      "Gece geç saatlerde yemek yemek",
      "Sigara içmek",
      "Tuzlu gıdalar tüketmek",
    ],
    answer: 0,
  }
];

const TestModal = ({ onClose }) => {
  // 20 soru içinden 5 tane rastgele seç ve başta sakla
  const [questions, setQuestions] = useState([]);
  const [nowquestion, setnowquestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    // 20 sorudan 5 rastgele seç
    const shuffled = [...nowquestions].sort(() => 0.5 - Math.random());
    const selectedFive = shuffled.slice(0, 5);
    setQuestions(selectedFive);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0 && !showFeedback && !finished) {
      handleAnswer(null);
    }
    const timer = setInterval(() => {
      if (!showFeedback && !finished) {
        setTimeLeft((prev) => prev - 1);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, showFeedback, finished]);

  const handleAnswer = (choice) => {
    setSelected(choice);
    setShowFeedback(true);

    if (choice === questions[nowquestion].answer) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      if (nowquestion + 1 < questions.length) {
        setnowquestion((prev) => prev + 1);
        setTimeLeft(15);
        setShowFeedback(false);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 1000);
  };

  const getResultMessage = () => {
    if (score === questions.length)
      return "Harika! Kalp krizi hakkında bilgilisin.";
    if (score >= 3) return "Çok iyi gidiyorsun, bilgin sağlam.";
    if (score >= 1) return "İyi bir başlangıç! Biraz daha çalışmalısın.";
    return "Daha çok bilgi edinmen gerekiyor. Sağlık her şeydir!";
  };

  if (questions.length === 0) return null; // Sorular yüklenene kadar boş göster

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-red-300 rounded-xl shadow-lg w-full max-w-xl p-6 text-center relative">
        <button
          className="absolute top-2 right-3 text-red-500 font-bold text-2xl"
          onClick={onClose}
        >
          ×
        </button>
        {!finished ? (
          <>
            <h2 className="text-lg font-bold text-[#a40000] mb-4">
              Soru {nowquestion + 1} / {questions.length}
            </h2>
            <p className="mb-4 text-gray-800 font-medium">
              {questions[nowquestion].nowquestion}
            </p>
            <div className="grid grid-cols-1 gap-3">
              {questions[nowquestion].options.map((opt, idx) => (
                <button
                  key={idx}
                  className={`p-2 border rounded-lg bg-gray-400 transition duration-200 ${
                    selected === idx
                      ? idx === questions[nowquestion].answer
                        ? "bg-green-400"
                        : "bg-red-400"
                      : "hover:bg-gray-500"
                  }`}
                  onClick={() => !showFeedback && handleAnswer(idx)}
                  disabled={showFeedback}
                >
                  {opt}
                </button>
              ))}
            </div>
            <p className="mt-4 text-sm text-gray-600">
              Kalan Süre: {timeLeft} saniye
            </p>
            {showFeedback && (
              <p className="mt-2 font-semibold text-[#a40000]">
                {selected === questions[nowquestion].answer
                  ? "Doğru cevap!"
                  : "Yanlış cevap!"}
              </p>
            )}
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-[#a40000] mb-3">
              Test Bitti
            </h2>
            <p className="text-lg mb-2">
              Doğru sayısı: {score} / {questions.length}
            </p>
            <p className="text-md font-medium text-gray-700">
              {getResultMessage()}
            </p>
            <button
              className="mt-5 px-4 py-2 bg-[#a40000] text-white rounded-lg"
              onClick={onClose}
            >
              Kapat
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TestModal;
