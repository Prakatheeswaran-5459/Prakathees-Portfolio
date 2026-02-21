import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PortfolioNavbar from "./components/Navbar";
import Hero from "./components/Hero";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ViewAllProjects from "./components/ViewAllProjects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Experience from "./components/Experiance ";

function App() {
  return (
    <Router>
      <PortfolioNavbar fixed='top'/>
      <div className="page-load">  {/* 👈 Add this wrapper */}
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Experience />
                <Education />
                <Skills />
                <Projects />
                <Contact />
                <Footer />
              </>
            }
          />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects" element={<ViewAllProjects />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
