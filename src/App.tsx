import Hero from "./components/Hero";
import Background from "./components/Background";
import NightOfAccident from "./components/NightOfAccident";
import Explosion from "./components/Explosion";
import Aftermath from "./components/Aftermath";
import Evacuation from "./components/Evacuation";
import LongTermImpact from "./components/LongTermImpact";
import Today from "./components/Today";
import ProgressBar from "./components/ProgressBar";
import AmbientSound from "./components/AmbientSound";

export default function App() {
  return (
    <main className="relative bg-black text-white overflow-x-hidden">
      <ProgressBar />
      <AmbientSound />
      <Hero />
      <Background />
      <NightOfAccident />
      <Explosion />
      <Aftermath />
      <Evacuation />
      <LongTermImpact />
      <Today />
    </main>
  );
}
