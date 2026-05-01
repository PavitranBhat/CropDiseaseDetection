export default function HowItWorks({ labels }) {
  return (
    <section className="how-section">

      {/* TITLE */}
      <div className="how-title">
        <span></span>
        <h2>{labels.howItWorks}</h2>
        <span></span>
      </div>

      {/* STEPS */}
      <div className="how-steps">

        <div className="step">
          <div className="step-number">1</div>
          <div className="step-icon">🌿</div>
          <h3>{labels.step1Title}</h3>
          <p>{labels.step1Desc}</p>
        </div>

        <div className="arrow">→</div>

        <div className="step">
          <div className="step-number">2</div>
          <div className="step-icon">🤖</div>
          <h3>{labels.step2Title}</h3>
          <p>{labels.step2Desc}</p>
        </div>

        <div className="arrow">→</div>

        <div className="step">
          <div className="step-number">3</div>
          <div className="step-icon">💊</div>
          <h3>{labels.step3Title}</h3>
          <p>{labels.step3Desc}</p>
        </div>

        <div className="arrow">→</div>

        <div className="step">
          <div className="step-number">4</div>
          <div className="step-icon">🔊</div>
          <h3>{labels.step4Title}</h3>
          <p>{labels.step4Desc}</p>
        </div>

      </div>

      {/* FEATURES */}
      <div className="features-box">
        <div className="feature">
          <h4>{labels.feature1Title}</h4>
          <p>{labels.feature1Desc}</p>
        </div>
        <div className="feature">
          <h4>{labels.feature2Title}</h4>
          <p>{labels.feature2Desc}</p>
        </div>
        <div className="feature">
          <h4>{labels.feature3Title}</h4>
          <p>{labels.feature3Desc}</p>
        </div>
        <div className="feature">
          <h4>{labels.feature4Title}</h4>
          <p>{labels.feature4Desc}</p>
        </div>
      </div>

    </section>
  );
}