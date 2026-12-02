import DeveloperSetup from './pages/DeveloperSetup';
import Resources from './pages/Resources';
import Skills from './pages/Skills';
import Work from './pages/Work';
import React from 'react';
import { BrowserRouter, NavLink, Routes, Route } from 'react-router-dom';
import { Button } from './components/Button/Button';
import './App.css';

function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>
      <h1>Harmanpreet Kaur</h1>
      <h2>Full Stack Web Development Student</h2>
      <p>
        I am passionate about building responsive, accessible and user-friendly web applications.
      </p>
      <p>Red River College Polytechnic | Winnipeg, Manitoba</p>
      <NavLink to="/work">
        <Button text="Explore My Work" backgroundColor="#7c3aed" />
      </NavLink>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="portfolio">
        <header className="navbar">
          <NavLink to="/" className="brand">
            HK Portfolio
          </NavLink>

          <nav aria-label="Main navigation">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/work">Work</NavLink>
            <NavLink to="/skills">Skills</NavLink>
            <NavLink to="/resources">Resources</NavLink>
            <NavLink to="/setup">Developer Setup</NavLink>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/setup" element={<DeveloperSetup />} />
          </Routes>
        </main>

        <footer>
          <p>© 2026 Harmanpreet Kaur | Developer Portfolio</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
