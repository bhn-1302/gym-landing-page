import { Footer } from "./components/layout/Footer";
import { Benefits } from "./sections/Benefits";
import { FinalCTA } from "./sections/FinalCTA";
import { Hero } from "./sections/Hero";
import { Princing } from "./sections/Princing";

function App() {
  return (
    <>
      <Hero />
      <Benefits />
      <Princing />
      <FinalCTA />
      <Footer />
    </>
  );
}

export default App;
