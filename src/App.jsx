import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { en } from "./content/en";
import { es } from "./content/es";
import Header from "./components/Header";
import Hero from "./components/Hero";
import DoorButtons from "./components/DoorButtons";
import VaccinesSection from "./components/VaccinesSection";
import FAQ from "./components/FAQ";
import RelatedResources from "./components/RelatedResources";
import RecordsSection from "./components/RecordsSection";
import Footer from "./components/Footer";

export default function App() {
  const [lang, setLang] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("vacunas-lang");
      if (saved === "en" || saved === "es") return saved;
      if (navigator.language?.startsWith("es")) return "es";
    }
    return "en";
  });

  const content = lang === "es" ? es : en;

  const handleToggleLang = (newLang) => {
    setLang(newLang);
    localStorage.setItem("vacunas-lang", newLang);
    document.documentElement.lang = newLang;
  };

  return (
    <div className="app">
      <Header content={content} onToggleLang={handleToggleLang} />
      <main key={lang}>
        <div className="container">
          <Hero content={content} />
          <DoorButtons content={content} />
        </div>
        <VaccinesSection content={content} />
        <FAQ content={content} />
        <RelatedResources content={content} />
        <RecordsSection content={content} />
      </main>
      <Footer content={content} />
      <Analytics />
    </div>
  );
}
