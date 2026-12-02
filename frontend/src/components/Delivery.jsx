
function Delivery() {
  return (
    <section className="delivery-section" id="about">
      <div className="delivery-content">
        <span className="section-label">BEYOND THE WEBSITE</span>

        <h2>
          From your shop
          <br />
          to their doorstep.
        </h2>

        <p>
          Selling online is only the beginning. VyapaarAI is
          designed to support local delivery partners as well
          as courier services, helping businesses serve more customers.
        </p>

        <a href="#get-started" className="primary-btn">
          Grow Your Business <span>→</span>
        </a>
      </div>

      <div className="delivery-visual">
        <div className="delivery-circle">📦</div>
        <div className="delivery-line"></div>

        <div className="delivery-stop">
          <span>🏪</span>
          <p>Your shop</p>
        </div>

        <div className="delivery-stop">
          <span>🛵</span>
          <p>Delivery partner</p>
        </div>

        <div className="delivery-stop">
          <span>🏡</span>
          <p>Your customer</p>
        </div>
      </div>
    </section>
  );
}

export default Delivery;
