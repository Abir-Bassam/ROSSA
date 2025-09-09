import React from "react";
import "./Footer.css";
import logo from "./img02.svg"; 


const Footer = () => {
  return (
    <footer className="footer">
      {/* قسم النشرة البريدية */}
      <div className="newsletter">
        <h3>Want More? Sign Up For Discounts & Flower Tips!</h3>
        <div className="subscribe">
          <input type="email" placeholder="your email..." />
          <button>Subscribe</button>
        </div>
      </div>

      {/* الروابط: 5 أعمدة */}
      <div className="footer-links">
        {/* العمود الأول: INFORMATION */}
        <div className="footer-section">
          <h4>INFORMATION</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* العمود الثاني: HELP */}
        <div className="footer-section">
          <h4>HELP</h4>
          <ul>
            <li><a href="#">Flower Care</a></li>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Account</a></li>
            <li><a href="#">Accessibility</a></li>
          </ul>
        </div>

        {/* العمود الثالث: الشعار + أيقونات التواصل */}
        <div className="footer-section social-section">
          <img src={logo} alt="Rosaa Logo" className="rosaa-logo" />
          <p className="foll">Follow us on social media</p>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-youtube"></i></a>
          </div>
        </div>

        {/* العمود الرابع: SHOP */}
        <div className="footer-section">
          <h4>SHOP</h4>
          <ul>
            <li><a href="#">All Products</a></li>
            <li><a href="#">Flowers</a></li>
            <li><a href="#">Plants</a></li>
            <li><a href="#">Gifts</a></li>
            <li><a href="#">Spring Flowers</a></li>
            <li><a href="#">Mother’s Day</a></li>
          </ul>
        </div>

        {/* العمود الخامس: نفس عناصر SHOP الإضافية */}
        <div className="footer-section">
          <ul>
            <li><a href="#">Same Day Flowers</a></li>
            <li><a href="#">Spring Flowers</a></li>
            <li><a href="#">Easter Sunday</a></li>
            <li><a href="#">Admin Day</a></li>
            <li><a href="#">Discounts and Coupons</a></li>
          </ul>
        </div>
      </div>

      {/* القسم السفلي: صورة الزهرة الصغيرة وبداخلها النص + أيقونات الدفع */}
      <div className="footer-bottom">
        <div className="flower-image-with-text">
          {/* عدّل مسار الصورة حسب مجلداتك */}
          <img src="\img42.jpg" alt="Flower" className="small-flower" />
          <h3>© 2023 Rosaa. All rights reserved</h3>
        </div>

        <div className="payment-methods">
          {/* عدّل مسار أيقونات الدفع حسب مجلداتك */}
          <img src="\img43.png" alt="Payment Methods" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
