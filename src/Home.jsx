import React from "react";
import Login from './Login'; 

function Home() {
  const scrollLeft = () => {
    document.getElementById("scroll-container").scrollBy({ left: -200, behavior: "smooth" });
  };
  const scrollRight = () => {
    document.getElementById("scroll-container").scrollBy({ left: 200, behavior: "smooth" });
  };

  return (
    <div>
      <div className="home">
        <img src="/img26.jpg" alt="Flower" className="home-image" />
        <div className="text-content">
          <h2>It's <em>Almost</em> Mom's Day</h2>
          <p>Celebrate Mom with Beautiful Flowers.</p>
          <button className="bot1">SHOP MOTHER'S DAY</button>
        </div>
      </div>

      <div className="section-1">
        <div className="section-1-left">
          <h2>Who We Are</h2>
          <h1>Online Flower Delivery Experts</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Phasellus tristique diam non orci pretium, quis euismod arcu ultricies.
          </p>
          <button>Learn More</button>
        </div>
        <div className="section-1-right">
          <img src="\img04.jpg" alt="Flower Bouquet" />
        </div>
      </div>

      <div className="section-2">
        <h2 className="section-2-title title">Anniversary Birthday Business Congratulations Get Well Graduation </h2>
        <div className="section-2-images">
          <div className="left-image">
            <img className="left" src="\img07.jpg" alt="Left" />
          </div>
          <div className="right-images">
            <img className="pic1" src="\img08.jpg" alt="Right 1" />
            <img className="pic2" src="\img09.jpg" alt="Right 2" />
          </div>
        </div>
      </div>

      <div className="shop-section">
        <h6>OUR FLOWERS</h6>
        <h2>SHOP BEST SELLERS</h2>
        <div className="scroll-wrapper">
          <button className="scroll-btn left-btn" onClick={scrollLeft}>←</button>
          <div className="scroll-container" id="scroll-container">
            <div className="item">
              <img src="/img10.jpg" alt="Flower 1" />
              <p>Beautiful Red Roses</p>
            </div>
            <div className="item">
              <img src="/img11.jpg" alt="Flower 2" />
              <p>Elegant White Lilies</p>
            </div>
            <div className="item">
              <img src="/img12.jpg" alt="Flower 3" />
              <p>Charming Pink Tulips</p>
            </div>
            <div className="item">
              <img src="/img13.jpg" alt="Flower 4" />
              <p>Bright Sunflowers</p>
            </div>
            <div className="item">
              <img src="/img14.jpg" alt="Flower 5" />
              <p>Lovely Mixed Bouquet</p>
            </div>
            <div className="item">
              <img src="/img18.jpg" alt="Flower 1" />
              <p>Beautiful Red Roses</p>
            </div>
            <div className="item">
              <img src="/img19.jpg" alt="Flower 2" />
              <p>Elegant White Lilies</p>
            </div>
            <div className="item">
              <img src="/img20.jpg" alt="Flower 3" />
              <p>Charming Pink Tulips</p>
            </div>
            <div className="item">
              <img src="/img21.jpg" alt="Flower 4" />
              <p>Bright Sunflowers</p>
            </div>
            <div className="item">
              <img src="/img22.jpg" alt="Flower 5" />
              <p>Lovely Mixed Bouquet</p>
            </div>
            <div className="item">
              <img src="/img23.jpg" alt="Flower 1" />
              <p>Beautiful Red Roses</p>
            </div>
            <div className="item">
              <img src="/img15.jpg" alt="Flower 2" />
              <p>Elegant White Lilies</p>
            </div>
            <div className="item">
              <img src="/img16.jpg" alt="Flower 3" />
              <p>Charming Pink Tulips</p>
            </div>
          </div>
          <button className="scroll-btn right-btn" onClick={scrollRight}>→</button>
        </div>
      </div>

      <div className="section-4">
        <h2 className="section-4-title">Don't Miss</h2>
        <h3 className="section-4-subtitle">Our Collection</h3>
        <div className="section-4-content">
          <div className="section-4-item">
            <img className="border" src="/img21.jpg" alt="Collection Item 1" />
            <p>Classics Collection</p>
          </div>
          <div className="section-4-item">
            <img className="border" src="/img22.jpg" alt="Collection Item 2" />
            <p>Spring Collection</p>
          </div>
          <div className="section-4-item">
            <img className="border" src="/img23.jpg" alt="Collection Item 3" />
            <p>Growers Collection</p>
          </div>
        </div>
      </div>

      <div className="section-5">
        <div className="section-5-right">
          <img src="/img41.png" alt="right Flower" />
          <div className="section-5-content">
            <h5>Everyday Flowers</h5>
            <h1>Same Day Delivery Flowers & Gifts</h1>
            <button className="shop-btn">SHOP SAME DAY FLOWERS</button>
          </div>
        </div>
        <div className="section-5-left">
          <img src="/img26.jpg" alt="left Flower" />
        </div>
      </div>

      <div className="section-6">
        <div className="section-6-content">
          <div className="section-6-item">
            <img className="border" src="/img14.jpg" alt="Collection Item 1" />
            <div class="product-info">
              <p class="product-name">Small Leather Bag</p>
              <p class="product-price">$96.64_$115.02</p>
            </div>
          </div>
          <div className="section-6-item">
            <img className="border" src="/img16.jpg" alt="Collection Item 2" />
            <div class="product-info">
              <p class="product-name">Ergonomic Leather Keyboard</p>
              <p class="product-price">$96.64_$115.02</p>
            </div>
          </div>
          <div className="section-6-item">
            <img className="border" src="/img27.jpg" alt="Collection Item 3" />
            <div class="product-info">
              <p class="product-name">Rustic Leather Shoes</p>
              <p class="product-price">$96.64_$115.02</p>
            </div>
          </div>
          <div className="section-6-item">
            <img className="border" src="/img29.jpg" alt="Collection Item 1" />
            <div class="product-info">
              <p class="product-name">Intilligent Rubber Keyboard</p>
              <p class="product-price">$96.64_$115.02</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section-7">
        <div className="section-7-image">
          <img src="/img30.jpg" alt="Summer Blooms" />
        </div>
        <div className="section-7-content">
          <div className="section-7-title">
            <h2>SHARE THE LOVE</h2>
          </div>
          <div className="section-7-discount">
            <h3>30% off</h3>
          </div>
          <div className="section-7-summer">
            <h4>Summer Blooms</h4>
          </div>
          <div className="section-7-description">
            <p>Our gorgeous summer collection is here.</p>
          </div>
          <button className="shop-now-btn">SHOP NOW</button>
        </div>
      </div>

      <div className="section-8">
        <div className="top-background">
          <div className="top-text">
            <h6>OUR PROMISE</h6>
            <h1>Happiness Delivered</h1>
          </div>
        </div>
        <div className="bottom-background">
          <p className="Thank">"Thank you so much for all of your help with our wedding flowers. You were able to create a bouquet that was more beautiful than I could have imagined." </p>
        </div>
        <div className="fourcard">
          <div className="bridging-card">
            <div className="icon">
              <img src="\img55.jpg" alt="Modern Approach Icon" />
            </div>
            <h4>A modern Approach</h4>
            <p>We use modern supply chain approaches for sourcing your freshest blooms.</p>
          </div>
          <div className="drop">
            <div className="icon">
              <img src="\img61.jpg" alt="Delivery Fast Icon" />
            </div>
            <h4>Delivery Fast</h4>
            <p>We use modern supply chain approaches for sourcing your freshest blooms.</p>
          </div>
          <div className="bridging-card">
            <div className="icon">
              <img src="\img65.jpg" alt="Sourced at the Farm Icon" />
            </div>
            <h4>Sourced at the Farm</h4>
            <p>We use modern supply chain approaches for sourcing your freshest blooms.</p>
          </div>
          <div className="drop">
            <div className="icon">
              <img src="\img69.jpg" alt="Flexible Icon" />
            </div>
            <h4>Flexible</h4>
            <p>We use modern supply chain approaches for sourcing your freshest blooms.</p>
          </div>
        </div>
      </div>


      <section class="two-cards-section">
        <div class="card normal-state">
          <img src="\img35.jpg" alt="Image 1"/>
          <div class="titles">
            <h4>CACTURES EXOTIC BLOOME </h4>
            <h1>The Best Places For Mother's Day Brunch In DC </h1>
            <h6>MAY 12, 2023 POST BY ADMIN</h6>
          </div>
        </div>
        <div class="card normal-state">
          <img src="\img36.jpg" alt="Image 2"/>
          <div class="titles">
            <h4>CACTURES EXOTIC BLOOME </h4>
            <h2>The Best Places For Mother's Day Brunch In DC </h2>
            <h6>MAY 12, 2023 POST BY ADMIN</h6>
          </div>
        </div>
        <div class="card normal-state">
          <img src="\img37.jpg" alt="Image 3"/>
          <div class="titles">
            <h4>CACTURES EXOTIC BLOOME </h4>
            <h2>The Best Places For Mother's Day Brunch In DC </h2>
            <h6>MAY 12, 2023 POST BY ADMIN</h6>
          </div>
        </div>
      </section>


      <div className="visit-our-shop-section">
  {/* النصف الأيسر: صورة كبيرة + صورة أصغر فوقها */}
  <div className="left-half">
    <img className="main-image" src="/img39.jpg" alt="Main Shop" />
    <img className="overlay-image" src="/img40.jpg" alt="Overlay Shop" />
  </div>

  {/* النصف الأيمن: معلومات ونصوص */}
  <div className="right-half">
    <h5>WHERE TO FIND US</h5>
    <h2>Visit Our Shop</h2>

    {/* قسم العنوان والتواصل متجاوران */}
    <div className="contact-container">
      <div className="left">
        <p className="shop-address">
          Rocca Flower Shop<br />
          2972 Westheimer Rd.<br />
          Santa Ana, Illinois, USA
        </p>
      </div>

      <div className="right">
        <p><strong>Chat with us</strong></p>
        <p><a href="tel:1-800-222-5667">1-800-222-5667</a></p>
        <p><a href="mailto:contact@acmeprincipe.com">contact@acmeprincipe.com</a></p>
      </div>
    </div>

    {/* ساعات العمل + زر الخريطة بجانبه */}
    <div className="shop-hours-container">
      <div className="shop-hours">
        <p>Mon - Sat: 7:00 am - 8:00 pm</p>
        <p>Sunday: 8:00 am - 6:00 pm</p>
      </div>
      <button className="view-map-btn">VIEW MAP</button>
    </div>
  </div>
</div>
<Login />

    </div>
  );
}

export default Home;
