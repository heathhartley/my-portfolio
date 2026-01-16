import { Routes, Route } from "react-router-dom";
import Header from "./components/header";
import AboutMe from "./pages/aboutme";
import Home from "./pages/home";
import Projects from "./pages/projects";
import HowIMadeThis from "./pages/howImadethis";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/aboutme" element={<AboutMe />} />
          <Route path="/projects" element={<Projects />} />
          <Route
            path="/how-i-made-this"
           element={<HowIMadeThis />} />
        </Routes>
      </main>
    </div>
  );
}
