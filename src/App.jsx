import { useEffect, useState } from "react";
import "./styles/variables.css";
import "./App.css";

import { writings, categories, getWritingById } from "./data/writings";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LiteratureSection from "./components/LiteratureSection";
import FeaturedSection from "./components/FeaturedSection";
import AboutSection from "./components/AboutSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import WorkReader from "./components/WorkReader";

function App() {
  const [selectedWriting, setSelectedWriting] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((t) => (t === "dark" ? "light" : "dark"));

  const openWriting = (writing) => {
    if (!writing) return;
    setSelectedWriting(writing);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeWriting = () => {
    setSelectedWriting(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredWritings = writings.filter((w) => {
    if (w.id === "reflections-2-page-44" || w.id === "page-44") return false;
    return selectedCategory === "All" || w.category === selectedCategory;
  });

  

  const page44 =
    getWritingById("reflections-2-page-44") || getWritingById("page-44");

  if (selectedWriting) {
    return (
      <WorkReader
        writing={selectedWriting}
        theme={theme}
        toggleTheme={toggleTheme}
        onClose={closeWriting}
      />
    );
  }

  return (
    <div className="app">
      <Navbar theme={theme} toggleTheme={toggleTheme} scrollToSection={scrollToSection} />
      <Hero scrollToSection={scrollToSection} />
      <LiteratureSection
        writings={filteredWritings}
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onOpen={openWriting}
      />
      <FeaturedSection page44={page44} onOpen={openWriting} />
      <AboutSection />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;