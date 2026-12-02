
function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "🌐",
      title: "Choose your language",
      description: "Start in Kannada, Hindi or English. Use the language you are comfortable with.",
      color: "step-one",
    },
    {
      number: "02",
      icon: "🎙️",
      title: "Tell us about your shop",
      description: "Tell AI about your business and products through voice or simple text.",
      color: "step-two",
    },
    {
      number: "03",
      icon: "🚀",
      title: "Launch your website",
      description: "Get your online storefront and start sharing it with your customers.",
      color: "step-three",
    },
  ];

  return (
    <section className="how-section" id="how-it-works">
      <div className="section-heading">
        <span className="section-label">THREE SIMPLE STEPS</span>
        <h2>
          From local shop to{" "}
          <span className="gradient-text">online store.</span>
        </h2>
        <p>Your business journey starts with a simple conversation.</p>
      </div>

      <div className="steps-grid">
        {steps.map((step, index) => (
          <>
            <div className="step-card" key={step.number}>
              <div className="step-number">{step.number}</div>
              <div className={`step-illustration ${step.color}`}>
                {step.icon}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>

            {index !== steps.length - 1 && (
              <div className="step-connector" key={`arrow-${step.number}`}>
                →
              </div>
            )}
          </>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
