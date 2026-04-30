import { useState } from "react";
import LandingPage from "./pages/LandingPage";
import CinematicIntro from "./components/CinematicIntro";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro && <CinematicIntro onComplete={() => setShowIntro(false)} />}
      <div className={!showIntro ? "animate-page-reveal" : "opacity-0"}>
        <LandingPage />
      </div>
    </>
  );
}

export default App;
