import React, { useState } from "react";
import logo from "./img02.svg";

function Navbar({ toggleDarkMode }) {
  const [sideNavOpen, setSideNavOpen] = useState(false);

  // دالة لتبديل حالة السايد ناف
  const toggleSideNav = () => {
    setSideNavOpen(!sideNavOpen);
  };

  // دالة للتمرير إلى قسم تسجيل الدخول
  const scrollToLogin = () => {
    const loginSection = document.getElementById("login-section");
    if (loginSection) {
      loginSection.scrollIntoView({ behavior: "smooth" }); // التمرير بسلاسة إلى القسم المحدد
    }
  };

  return (
    <>
      <nav className="navbar">
        {/* القسم الأول: خلفية سوداء */}
        <div className="top-banner top-banner1">
          <div className="envato-logo">envatomarket</div>
          <button className="buy-now-btn">buy now</button>
        </div>

        {/* القسم الثاني: خلفية زهري */}
        <div className="top-banner top-banner2">
          <p className="promo-text">
            Save $10 On Mother's Day Flowers With Flex Delivery Order Now
          </p>
        </div>

        <div className="navbar-top">
          <div className="search-box">🔍 Search</div>
          <div className="logo">
            <img src={logo} alt="ROSSA Logo" />
          </div>
          <div className="nav-right">
            <span>My Account</span>
            <button>icon</button>
            <button onClick={toggleSideNav}>==</button>
          </div>
        </div>

        <div className="navbar-bottom">
          <ul>
            <li><a href="#">HOME</a></li>
            <li><a href="#">SHOP</a></li>
            <li><a href="#">BLOG</a></li>
            <li><a href="#">CONTACT</a></li>
          </ul>
        </div>
      </nav>

      {/* السايد ناف يظهر عندما تكون حالته مفتوحة */}
      {sideNavOpen && (
        <div className="side-nav">
          <button className="close-btn" onClick={toggleSideNav}>X</button>
          <ul>
          <li onClick={scrollToLogin}>Login</li>
            <li>SHOP</li>
            <li>BLOG</li>
            <li>CONTACT</li>
            {/* عند الضغط على DARK MODE يتم تفعيل الدارك مود وإغلاق السايد ناف */}
            <li onClick={() => { toggleDarkMode(); toggleSideNav(); }}>DARK MODE</li>
          </ul>
        </div>
      )}
    </>
  );
}

export default Navbar;
