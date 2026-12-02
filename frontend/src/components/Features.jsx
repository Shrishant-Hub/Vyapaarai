
function Features() {
  const features = [
    {
      icon: "🤖",
      title: "Your AI business assistant",
      description: "Tell AI what you want in simple words. It helps create and update your website.",
      color: "feature-purple",
      link: "Work smarter →",
    },
    {
      icon: "🎙️",
      title: "Speak in your language",
      description: "Use voice or text in Kannada, Hindi or English. No complicated instructions.",
      color: "feature-blue",
      link: "Talk naturally →",
    },
    {
      icon: "🛍️",
      title: "Your own online shop",
      description: "Showcase products, photos, prices and offers through a shareable website.",
      color: "feature-yellow",
      link: "Go online →",
    },
    {
      icon: "📊",
      title: "Easy business dashboard",
      description: "Manage products, stock, orders and customers from one simple dashboard.",
      color: "feature-green",
      link: "Stay organised →",
    },
    {
      icon: "🚚",
      title: "Delivery made easier",
      description: "Support for courier services and local delivery partners.",
      color: "feature-orange",
      link: "Deliver anywhere →",
    },
    {
      icon: "💳",
      title: "Flexible payments",
      description: "Support COD, UPI and online payment options as they become available.",
      color: "feature-pink",
      link: "Get paid easily →",
    },
  ];

  return (
    <section className="section features-section" id="features">
      <div className="section-heading">
        <span className="section-label">WHAT YOU GET</span>
        <h2>
          Everything to grow your business.
          <br />
          <span className="gradient-text">Nothing complicated.</span>
        </h2>
        <p>
          No coding. No technical knowledge. Just the tools
          you need to take your business online.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <div className={`feature-card ${feature.color}`} key={feature.title}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <span className="feature-link">{feature.link}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
