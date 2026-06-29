import { useEffect } from "react";
import { useSpeak } from "../hooks/useSpeak";
import { S } from "../theme";
import { T, Header } from "../components/ui";

export function InfoScreen({ title, content, onBack }) {
  const { speak } = useSpeak();
  useEffect(() => { speak(title + ". " + content); }, []);
  return (
    <div style={S.screen}>
      <Header title={title} onBack={onBack} />
      <div style={{ padding: 20 }}>
        <T style={{ lineHeight: 2.2, fontSize: 15, color: "#1E293B" }}>{content}</T>
      </div>
    </div>
  );
}

export function BookViewer({ title, note, onBack }) {
  const { speak } = useSpeak();
  useEffect(() => { speak(title + ". " + note); }, []);
  return (
    <div style={S.screen}>
      <Header title={title} onBack={onBack} />
      <div style={{ padding: 24, textAlign: "center" }}>
        <div style={{ fontSize: 80, marginBottom: 16 }}>📄</div>
        <T style={{ fontSize: 16, fontWeight: 700, color: "#0D2D6B", marginBottom: 8 }}>{title}</T>
        <T style={{ color: "#64748B", fontSize: 14, marginBottom: 24 }}>{note}</T>
        <div style={{ background: "#E0F7F5", borderRadius: 12, padding: 16, border: "2px dashed #00A896" }}>
          <T style={{ fontSize: 13, color: "#00A896" }}>💡 يمكن تحميل الكتاب الرقمي PDF من هنا في النسخة الكاملة للتطبيق</T>
        </div>
      </div>
    </div>
  );
}
