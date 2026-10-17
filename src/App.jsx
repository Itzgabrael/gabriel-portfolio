import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LearningJourney from "./components/LearningJourney";
function App(){
  return(
    <main className="bg-slate-950 min-h-screen">
      <Navbar/>
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
      <LearningJourney/>
      <Contact/>
      <Footer/>
    </main>
  );
}
export default App;