import { useState } from "react";
import { LEVELS } from "./theme";
import { Splash, LevelsIntro, Register, Login } from "./screens/onboarding";
import { PersonalSpace } from "./screens/dashboard";
import { PrimaryScreen, Grade1Screen } from "./screens/primary";
import { MiddleScreen } from "./screens/middle";
import { SecondaryScreen } from "./screens/secondary";
import { GuidanceScreen } from "./screens/GuidanceScreen";
import { RulesScreen } from "./screens/RulesScreen";
import { RightsScreen } from "./screens/RightsScreen";
import { ParentsScreen } from "./screens/ParentsScreen";
import { BookViewer } from "./screens/info";

export default function App() {
  const [phase, setPhase] = useState("splash");
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState(null);

  if (phase === "splash") return <Splash onDone={() => setPhase("levels")} />;
  if (phase === "levels") return <LevelsIntro onContinue={() => setPhase("register")} />;
  if (phase === "register") return <Register onSubmit={(u) => { setUser(u); setPhase("login"); }} onHaveAccount={() => setPhase("login")} />;
  if (phase === "login") return <Login user={user} onSuccess={(loggedInUser) => { if (loggedInUser) setUser(loggedInUser); setPhase("dashboard"); }} onBackToRegister={() => setPhase("register")} />;

  const back = () => setScreen(null);
  if (screen === "primary")   return <PrimaryScreen onBack={back} />;
  if (screen === "middle")    return <MiddleScreen onBack={back} />;
  if (screen === "secondary") return <SecondaryScreen onBack={back} />;
  if (screen === "guidance")  return <GuidanceScreen onBack={back} />;
  if (screen === "grade1")    return <Grade1Screen onBack={back} />;
  if (screen === "rules")     return <RulesScreen onBack={back} />;
  if (screen === "rights")    return <RightsScreen onBack={back} />;
  if (screen === "parents")   return <ParentsScreen onBack={back} />;
  if (screen === "gradePlaceholder") {
    const levelObj = LEVELS.find((l) => l.id === user?.level);
    return <BookViewer title={(levelObj?.label || "") + (user?.year ? (" - " + user.year) : "")} note="محتوى هذا المستوى قيد الإضافة، سيتوفر قريباً بإذن الله." onBack={back} />;
  }

  return <PersonalSpace user={user} onNav={setScreen} onLogout={() => { setUser(null); setScreen(null); setPhase("splash"); }} />;
}
