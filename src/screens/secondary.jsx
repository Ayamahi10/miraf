import { useState, useEffect } from "react";
import { useSpeak } from "../hooks/useSpeak";
import { S } from "../theme";
import { Header, SCard, T } from "../components/ui";
import { BookViewer } from "./info";

export function SecondaryScreen({ onBack }) {
  const { speak } = useSpeak();
  const [active, setActive] = useState(null);
  useEffect(() => { speak("التعليم الثانوي. اختر الشعبة الدراسية"); }, []);
  if (active) return <BookViewer title={active} note="محتوى هذه الشعبة قيد الإضافة، سيتوفر قريباً بإذن الله." onBack={() => setActive(null)} />;
  const branches = [
    { name: "شعبة العلوم", emoji: "🔬", bg: "#E0F7FA" },
    { name: "شعبة الآداب والفلسفة", emoji: "📜", bg: "#F3E5F5" },
    { name: "شعبة الآداب واللغات", emoji: "🌐", bg: "#E8F5E9" },
    { name: "شعبة الرياضيات", emoji: "∑", bg: "#FFF9C4" },
  ];
  return (
    <div style={S.screen}>
      <Header title="التعليم الثانوي" onBack={onBack} />
      <T style={S.sectionTitle}>الشعب الدراسية</T>
      <div style={S.grid}>
        {branches.map((b, i) => (<SCard key={i} label={b.name} emoji={b.emoji} bg={b.bg} onClick={() => setActive(b.name)} />))}
      </div>
    </div>
  );
}
