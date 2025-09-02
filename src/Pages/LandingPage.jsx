import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="landing-content">
        {/* Left Section - Image */}
        <div className="landing-image">
          <img
            src="https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/001/790/529/datas/gallery.jpg"
            alt="Stone Paper Scissors"
          />
        </div>

        {/* Right Section - Info */}
        <div className="landing-info">
          <h1 className="landing-title">
            Welcome to <span className="highlight">Stone Paper Scissors</span>
          </h1>
          <p className="landing-subtitle">
            A fun and classic game to test your luck and strategy!
          </p>

          <div className="instructions">
            <h2>How to Play:</h2>
            <ul>
              <li>👊 <b>Stone</b> beats Scissors</li>
              <li>📄 <b>Paper</b> beats Stone</li>
              <li>✂️ <b>Scissors</b> beats Paper</li>
              <li>If both choose the same → It’s a <b>Draw</b></li>
            </ul>
          </div>

          <button
            className="get-started-btn"
            onClick={() => navigate("/game")}
          >
            🚀 Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
