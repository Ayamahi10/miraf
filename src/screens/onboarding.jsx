import { useState, useEffect } from "react";
import { C, LEVELS } from "../theme";
import { T, Field } from "../components/ui";

// 1. Splash — logo d'intro
export function Splash({ onDone }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t3 = setTimeout(() => onDone(), 2600);
    return () => { clearTimeout(t1); clearTimeout(t3); };
  }, []);
  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg,${C.navy} 0%,#1a4a9e 55%,${C.teal} 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
      <div style={{ transition: "opacity 0.9s,transform 0.9s", opacity: phase >= 0 ? 1 : 0, transform: phase >= 0 ? "scale(1)" : "scale(0.6)" }}>
        <img src="/MM.png" alt="MIRAF" style={{ width: 170, height: 170, objectFit: "contain", filter: "drop-shadow(0 6px 24px rgba(0,0,0,0.45))" }} />
      </div>
      <div style={{ transition: "opacity 0.7s,transform 0.7s", transitionDelay: "0.3s", opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? "translateY(0)" : "translateY(20px)", textAlign: "center" }}>
        <div style={{ fontSize: 38, fontWeight: 900, color: C.white, letterSpacing: 4 }}>MIRAF</div>
        <div style={{ fontSize: 15, color: "rgba(255,255,255,0.75)", marginTop: 4 }}>معراف • تطبيق تفاعلي للبرنامج الجزائري</div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        {[0, 1, 2].map((i) => (<div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: C.white, opacity: phase >= 1 ? 0.9 : 0.2, transition: `opacity 0.4s ${i * 0.2}s` }} />))}
      </div>
    </div>
  );
}

// 2. Présentation des trois أطوار التعليم avant l'inscription
export function LevelsIntro({ onContinue }) {
  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg,${C.navy} 0%, #1a4a9e 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, gap: 18, fontFamily: "'Cairo','Segoe UI',sans-serif", direction: "rtl" }}>
      <img src="/MM.png" alt="MIRAF" style={{ width: 70, height: 70, objectFit: "contain" }} />
      <T silent style={{ color: C.white, fontSize: 21, fontWeight: 800, textAlign: "center" }}>منظومتنا التربوية</T>
      <T silent style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, textAlign: "center", marginBottom: 4 }}>تطبيق معراف يغطي جميع الأطوار التعليمية في الجزائر</T>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%", maxWidth: 340 }}>
        {LEVELS.map((l, i) => (
          <div
            key={l.id}
            style={{ background: "rgba(255,255,255,0.08)", border: `2px solid ${l.color}`, borderRadius: 16, padding: "16px 18px", display: "flex", alignItems: "center", gap: 14, animation: `fadeUp 0.55s ease ${i * 0.15}s both` }}
          >
            <div style={{ width: 52, height: 52, borderRadius: 14, background: l.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>{l.emoji}</div>
            <div style={{ color: C.white }}>
              <div style={{ fontWeight: 800, fontSize: 15 }}>{l.label}</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>{l.years.length} مستويات دراسية</div>
            </div>
          </div>
        ))}
      </div>
      <button onClick={onContinue} style={{ marginTop: 14, background: C.teal, color: C.white, border: "none", borderRadius: 14, padding: "14px 44px", fontSize: 16, fontWeight: 800, cursor: "pointer", boxShadow: "0 6px 20px rgba(0,168,150,0.4)" }}>ابدأ التسجيل ←</button>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}

// 3. Inscription — infos personnelles + طور التعليم + السنة الدراسية
export function Register({ onSubmit, onHaveAccount }) {
  const [form, setForm] = useState({ name: "", phone: "", password: "", confirm: "", level: "", year: "" });
  const [error, setError] = useState("");

  const levelObj = LEVELS.find((l) => l.id === form.level);

  const submit = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.password) { setError("الرجاء تعبئة جميع الحقول الشخصية"); return; }
    if (form.password !== form.confirm) { setError("كلمتا السر غير متطابقتين"); return; }
    if (!form.level) { setError("الرجاء اختيار طور التعليم"); return; }
    if (!form.year) { setError("الرجاء اختيار السنة الدراسية"); return; }
    setError("");
    const account = { name: form.name.trim(), phone: form.phone.trim(), password: form.password, level: form.level, year: form.year };
    // Persist so Login can match credentials even after page refresh or
    // when the user navigates to login via "لدي حساب بالفعل؟"
    try { localStorage.setItem("miraf_account", JSON.stringify(account)); } catch (_) {}
    onSubmit(account);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F7F9FC", fontFamily: "'Cairo','Segoe UI',sans-serif", direction: "rtl", paddingBottom: 40 }}>
      <div style={{ background: `linear-gradient(135deg,${C.navy},#1a4a9e)`, padding: "28px 20px", textAlign: "center" }}>
        <img src="/MM.png" alt="MIRAF" style={{ width: 54, height: 54, marginBottom: 8, objectFit: "contain" }} />
        <T silent style={{ color: C.white, fontSize: 19, fontWeight: 800 }}>إنشاء حساب جديد</T>
      </div>
      <div style={{ padding: 20, maxWidth: 420, margin: "0 auto" }}>
        <T silent style={{ fontSize: 14, fontWeight: 800, color: C.navy, margin: "0 0 10px" }}>المعلومات الشخصية</T>
        <Field label="الاسم الكامل" value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} placeholder="مثال: محمد بن علي" />
        <Field label="رقم الهاتف" value={form.phone} onChange={(v) => setForm((f) => ({ ...f, phone: v }))} placeholder="05xxxxxxxx" type="tel" />
        <Field label="كلمة السر" value={form.password} onChange={(v) => setForm((f) => ({ ...f, password: v }))} type="password" />
        <Field label="تأكيد كلمة السر" value={form.confirm} onChange={(v) => setForm((f) => ({ ...f, confirm: v }))} type="password" />

        <T silent style={{ fontSize: 14, fontWeight: 800, color: C.navy, margin: "18px 0 10px" }}>اختر طور التعليم</T>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {LEVELS.map((l) => (
            <div key={l.id} onClick={() => setForm((f) => ({ ...f, level: l.id, year: "" }))}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 12, border: `2px solid ${form.level === l.id ? l.color : "#CBD5E1"}`, background: form.level === l.id ? `${l.color}18` : C.white, cursor: "pointer" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: l.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{l.emoji}</div>
              <span style={{ fontWeight: 700, color: C.text, fontSize: 14 }}>{l.label}</span>
              {form.level === l.id && <span style={{ marginRight: "auto", color: l.color, fontWeight: 900, fontSize: 16 }}>✓</span>}
            </div>
          ))}
        </div>

        {levelObj && (
          <>
            <T silent style={{ fontSize: 14, fontWeight: 800, color: C.navy, margin: "18px 0 10px" }}>اختر السنة الدراسية</T>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {levelObj.years.map((y) => (
                <div key={y} onClick={() => setForm((f) => ({ ...f, year: y }))}
                  style={{ padding: "8px 14px", borderRadius: 20, border: `2px solid ${form.year === y ? levelObj.color : "#CBD5E1"}`, background: form.year === y ? levelObj.color : C.white, color: form.year === y ? C.white : C.text, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>{y}</div>
              ))}
            </div>
          </>
        )}

        {error && <div style={{ marginTop: 14, color: C.red, fontSize: 13, fontWeight: 700, textAlign: "center" }}>{error}</div>}

        <button onClick={submit} style={{ width: "100%", marginTop: 24, background: C.teal, color: C.white, border: "none", borderRadius: 14, padding: 15, fontSize: 16, fontWeight: 800, cursor: "pointer", boxShadow: "0 6px 18px rgba(0,168,150,0.35)" }}>إنشاء الحساب</button>
        <div onClick={onHaveAccount} style={{ textAlign: "center", marginTop: 16, color: C.navy, fontSize: 13, fontWeight: 700, cursor: "pointer", opacity: 0.75 }}>لدي حساب بالفعل؟ تسجيل الدخول</div>
      </div>
    </div>
  );
}

// 4. Connexion
export function Login({ user, onSuccess, onBackToRegister }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (!phone.trim() || !password) { setError("الرجاء إدخال رقم الهاتف وكلمة السر"); return; }

    // Primary check: match against the account passed from Register (in-memory)
    if (user && phone.trim() === user.phone && password === user.password) {
      setError(""); onSuccess(user); return;
    }

    // Fallback: match against the persisted account in localStorage
    // This covers: "لدي حساب بالفعل؟" path (user prop is null) + page refresh
    try {
      const stored = localStorage.getItem("miraf_account");
      if (stored) {
        const account = JSON.parse(stored);
        if (phone.trim() === account.phone && password === account.password) {
          setError(""); onSuccess(account); return;
        }
      }
    } catch (_) {}

    setError("رقم الهاتف أو كلمة السر غير صحيحة");
  };

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg,${C.navy} 0%, #1a4a9e 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'Cairo','Segoe UI',sans-serif", direction: "rtl" }}>
      <img src="/MM.png" alt="MIRAF" style={{ width: 80, height: 80, marginBottom: 18, objectFit: "contain" }} />
      <div style={{ background: C.white, borderRadius: 20, padding: 24, width: "100%", maxWidth: 360, boxShadow: "0 12px 40px rgba(0,0,0,0.25)" }}>
        <T silent style={{ fontSize: 18, fontWeight: 800, color: C.navy, textAlign: "center", marginBottom: 18 }}>تسجيل الدخول</T>
        <Field label="رقم الهاتف" value={phone} onChange={setPhone} placeholder="05xxxxxxxx" type="tel" />
        <Field label="كلمة السر" value={password} onChange={setPassword} type="password" />
        {error && <div style={{ color: C.red, fontSize: 13, fontWeight: 700, textAlign: "center", marginBottom: 8 }}>{error}</div>}
        <button onClick={submit} style={{ width: "100%", marginTop: 8, background: C.navy, color: C.white, border: "none", borderRadius: 12, padding: 14, fontSize: 15, fontWeight: 800, cursor: "pointer" }}>دخول</button>
        <div onClick={onBackToRegister} style={{ textAlign: "center", marginTop: 14, color: C.teal, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>ليس لدي حساب؟ سجل الآن</div>
      </div>
    </div>
  );
}
