
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="eyebrow">
          <span className="live-dot"></span>
          AI-powered business platform
        </div>

        <h1>
          Your business deserves
          <br />
          to be <span className="gradient-text">online.</span>
          <br />
          <span className="simple-text">
            And it's easier than ever.
          </span>
        </h1>

        <p className="hero-description">
          Create your own online shop, manage products, receive orders
          and grow your business — all by simply talking to AI in
          your own language.
        </p>

        <div className="hero-buttons">
          <a href="#get-started" className="primary-btn">
            Create My Free Website <span>→</span>
          </a>

          <a href="#how-it-works" className="secondary-btn">
            ▶ See How It Works
          </a>
        </div>

        <div className="hero-trust">
          <div className="avatar-stack">
            <span>👩</span>
            <span>👨</span>
            <span>👩‍🌾</span>
          </div>

          <p>
            Built for local businesses.
            <br />
            <strong>Simple for everyone.</strong>
          </p>
        </div>
      </div>

      <div className="hero-visual">
        <div className="floating-tag tag-top">
          <span>✨</span> AI creates your website
        </div>

        <div className="store-card">
          <div className="store-topbar">
            <div className="store-dots">
              <i></i><i></i><i></i>
            </div>
            <span>vyapaarai.com/shop/lakshmi</span>
            <span>↗</span>
          </div>

          <div className="store-content">
            <div className="store-header">
              <div className="shop-avatar">🛍️</div>
              <div>
                <h3>Lakshmi's Store</h3>
                <p>Local products • Davangere</p>
              </div>
              <span className="verified">✓</span>
            </div>

            <div className="store-banner">
              <div>
                <span>WELCOME TO OUR STORE</span>
                <h2>Shopping made easy!</h2>
                <p>Quality products, local love ❤️</p>
              </div>
              <div className="banner-emoji">🛒</div>
            </div>

            <div className="product-heading">
              <h3>Popular products</h3>
              <span>View all →</span>
            </div>

            <div className="product-grid">
              <div className="product">
                <div className="product-image product-one">👕</div>
                <p>Cotton Shirt</p>
                <strong>₹600</strong>
              </div>

              <div className="product">
                <div className="product-image product-two">🥭</div>
                <p>Fresh Mangoes</p>
                <strong>₹120</strong>
              </div>

              <div className="product">
                <div className="product-image product-three">🥜</div>
                <p>Local Snacks</p>
                <strong>₹80</strong>
              </div>
            </div>

            <div className="store-bottom">
              <span>🌐 Your own online shop</span>
              <span>🛒 Easy ordering</span>
            </div>
          </div>
        </div>

        <div className="floating-tag tag-bottom">
          <span>🎉</span> Your shop is ready!
        </div>
      </div>
    </section>
  );
}

export default Hero;
