import React, { useState } from "react";
import Home from "./Home";
import Navbar from "./Navbar";
import Footer from "./Footer"; 
import "./style.css";
import "./Footer.css";
import "./Darkmode.css";
import "./Login.css";
import Login from "./Login";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-mode", !darkMode);
  };

  const toggleLogin = () => {
    setShowLogin(!showLogin);
  };

  return (
    <div className={darkMode ? "dark-mode" : ""}>
      <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} toggleLogin={toggleLogin} />
      <Home />
      {showLogin && (
        <section id="login-section">
          <Login darkMode={darkMode} />
        </section>
      )}
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;