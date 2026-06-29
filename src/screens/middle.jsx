import { useState, useEffect } from "react";
import { useSpeak } from "../hooks/useSpeak";
import { S } from "../theme";
import { Header, SCard, T } from "../components/ui";
import { BookViewer } from "./info";

export function MiddleScreen({ onBack }) {
  const { speak } = useSpeak();
  const [active, setActive] = useState(null);
  useEffect(() => { speak("التعليم المتوسط. اختر السنة الدراسية"); }, []);
  if (active) return <BookViewer title={active} note="محتوى هذا المستوى قيد الإضافة، سيتوفر قريباً بإذن الله." onBack={() => setActive(null)} />;
  const grades = ["السنة الأولى", "السنة الثانية", "السنة الثالثة", "السنة الرابعة"];
  return (
    <div style={S.screen}>
      <Header title="التعليم المتوسط" onBack={onBack} />
      <T style={S.sectionTitle}>المستويات</T>
      <div style={S.grid}>
        {grades.map((g, i) => (<SCard key={i} label={g} emoji={["1️⃣", "2️⃣", "3️⃣", "4️⃣"][i]} bg={["#E3F2FD", "#E8F5E9", "#FFF3E0", "#F3E5F5"][i]} onClick={() => setActive(g)} />))}
      </div>
    </div>
  );
}
