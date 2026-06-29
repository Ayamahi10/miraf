import { useState } from "react";
import { LEVELS } from "./theme";
import { Splash, LevelsIntro, Register, Login } from "./screens/onboarding";
import { PersonalSpace } from "./screens/dashboard";
import { PrimaryScreen, Grade1Screen } from "./screens/primary";
import { MiddleScreen } from "./screens/middle";
import { SecondaryScreen } from "./screens/secondary";
import { GuidanceScreen } from "./screens/guidance";
import { InfoScreen, BookViewer } from "./screens/info";

export default function App() {
  const [phase, setPhase] = useState("splash"); // splash | levels | register | login | dashboard
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState(null);

  if (phase === "splash") return <Splash onDone={() => setPhase("levels")} />;
  if (phase === "levels") return <LevelsIntro onContinue={() => setPhase("register")} />;
  if (phase === "register") return <Register onSubmit={(u) => { setUser(u); setPhase("login"); }} onHaveAccount={() => setPhase("login")} />;
  if (phase === "login") return <Login user={user} onSuccess={(loggedInUser) => { if (loggedInUser) setUser(loggedInUser); setPhase("dashboard"); }} onBackToRegister={() => setPhase("register")} />;

  // phase === "dashboard"
  const back = () => setScreen(null);
  if (screen === "primary") return <PrimaryScreen onBack={back} />;
  if (screen === "middle") return <MiddleScreen onBack={back} />;
  if (screen === "secondary") return <SecondaryScreen onBack={back} />;
  if (screen === "guidance") return <GuidanceScreen onBack={back} />;
  if (screen === "grade1") return <Grade1Screen onBack={back} />;
  if (screen === "gradePlaceholder") {
    const levelObj = LEVELS.find((l) => l.id === user?.level);
    return <BookViewer title={(levelObj?.label || "") + (user?.year ? (" - " + user.year) : "")} note="محتوى هذا المستوى قيد الإضافة، سيتوفر قريباً بإذن الله." onBack={back} />;
  }
  if (screen === "rules") return <InfoScreen title="القانون الداخلي للمؤسسة" content="يتضمن هذا القسم القانون الداخلي للمؤسسة التربوية، بما في ذلك حقوق وواجبات جميع أطراف العملية التربوية." onBack={back} />;
  if (screen === "rights") return <InfoScreen title="حقوق التلميذ" content="يتمتع كل تلميذ بحق التعليم الجيد، والمعاملة الكريمة، والمشاركة الفعلية في الحياة المدرسية." onBack={back} />;
  if (screen === "parents") return <InfoScreen title="فضاء الأولياء" content="فضاء مخصص للتواصل بين الأولياء والمؤسسة التربوية، لمتابعة تطور أبنائهم ومشاركتهم في الحياة المدرسية." onBack={back} />;

  return <PersonalSpace user={user} onNav={setScreen} onLogout={() => { setUser(null); setScreen(null); setPhase("splash"); }} />;
}
