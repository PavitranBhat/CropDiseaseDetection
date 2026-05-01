
import { useState } from "react";

export default function ResultSection({
  prediction,
  previewUrl,
  history = []
}) {
  const [showAllHistory, setShowAllHistory] = useState(false);
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="result-wrapper">

      {/* ===== DETECTION ===== */}
      <div className="result-card">

        <h3>✔ Detection Result</h3>

        <div className="result-row">

          {/* LEFT */}
          <div className="result-left">
            <img src={previewUrl} className="result-img" />

            <div className="result-info">
              <h2>⚠ {prediction?.label || "Leaf Spot"}</h2>
              <p>{prediction?.scientific || "Alternaria solani"}</p>

              <p>Confidence Score</p>
              <h3>{Math.round((prediction?.confidence || 0) * 100)}%</h3>

              <div className="bar">
                <div
                  className="fill"
                  style={{
                    width: `${(prediction?.confidence || 0) * 100}%`
                  }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="result-box">
            <h4>🌱 What to do?</h4>
            <ul>
              <li>Use recommended fungicide</li>
              <li>Remove infected leaves</li>
              <li>Avoid overhead watering</li>
              <li>Ensure good air circulation</li>
            </ul>
          </div>

        </div>
      </div>

      {/* ===== AI ADVICE ===== */}
     <div className="card ai-card">

  <div className="ai-content">
    <h4>✨ AI Advice (Detailed)</h4>

    {/* 🔥 SHORT / FULL TOGGLE */}
    <p>
      {showMore
        ? (prediction?.remedy?.fullText ||
           "This disease is mainly caused by fungus in warm and humid conditions. It can spread quickly if not treated early. Follow proper fungicide treatment, remove infected leaves, and maintain proper air circulation to prevent spread.")
        : (prediction?.remedy?.cause ||
           "This disease is mainly caused by fungus in warm and humid conditions. It can spread quickly if not treated early.")
      }
    </p>
  </div>

  {/* 🔥 BUTTON TOGGLE */}
  <button
    className="view-btn"
    onClick={() => setShowMore(!showMore)}
  >
    {showMore ? "View Less ↑" : "View More ↓"}
  </button>

</div>

      {/* ===== AUDIO ===== */}
      <div className="card audio-card">
        <div>
          <h4>🔊 Listen in Kannada</h4>
          <p>Tap to hear treatment advice</p>
        </div>

        <button className="play-btn">▶ Play Audio</button>
      </div>

      {/* ===== HISTORY ===== */}
<div className="card">

  <div className="history-header">
    <h4>🕘 Recent History</h4>
  </div>

  {/* 🔥 SHOW 3 OR ALL */}
  {(showAllHistory ? history : history.slice(0, 3)).map((item, i) => (
    <div key={i} className="history-item">
      <img src={item.image} />

      <div>
        <p>{item.label || "Unknown"}</p>
        <small>{item.time}</small>
      </div>

      <span className="score">
        {Math.round((item.confidence || 0) * 100)}%
      </span>
    </div>
  ))}

  {/* 🔥 VIEW MORE BUTTON */}
  {history.length > 3 && (
    <div className="history-footer">
      <button
        className="view-btn"
        onClick={() => setShowAllHistory(!showAllHistory)}
      >
        {showAllHistory ? "View Less ↑" : "View More ↓"}
      </button>
    </div>
  )}

</div>

      {/* ===== HELP ===== */}
      <div className="help-footer">
        <div>
          <h4>Need Help?</h4>
          <p>We are here to help you!</p>
        </div>

        <div>
          <h3>📞 1800-123-4567</h3>
          <p>Mon - Sat: 9 AM to 6 PM</p>
        </div>
      </div>

    </div>
  );
}