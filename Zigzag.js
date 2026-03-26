import React from "react";

const Zigzag = () => {
  return (
    <section className="zigzag-section">

      <h1 style={{ marginTop: "-80px", paddingBottom: "30px" }}>
        Why Choose Speechify?
      </h1>

      {/* Feature 1 */}
      <div className="zigzag-row">
        <div className="zigzag-text">
          <span className="tag1">SMART TECHNOLOGY</span>
          <h2>AI-Powered Pronunciation Analysis</h2>
          <p>
            Provides real-time feedback to improve clarity and confidence.
          </p>
        </div>

        <div className="zigzag-image">
          <img
            src="https://images.unsplash.com/photo-1633311905139-7b6088a69e33"
            alt=""
            className="imageReveal"
          />
        </div>
      </div>

      {/* Feature 2 */}
      <div className="zigzag-row reverse">
        <div className="zigzag-text">
          <span className="tag1">PROGRESS TRACKING</span>
          <h2>Track Growth With Insights</h2>
          <p>
            Visual dashboards help parents monitor improvement.
          </p>
        </div>

        <div className="zigzag-image">
          <img
            src="https://plus.unsplash.com/premium_photo-1682310075673-b408eb1ca6fd"
            alt=""
            className="imageReveal"
          />
        </div>
      </div>

      {/* Feature 3 */}
      <div className="zigzag-row">
        <div className="zigzag-text">
          <span className="tag1">PERSONALIZED LEARNING</span>
          <h2>Tailored Exercises</h2>
          <p>
            Adaptive learning ensures steady improvement.
          </p>
        </div>

        <div className="zigzag-image">
          <img
            src="https://images.unsplash.com/photo-1525829528215-ffae12a76ac8"
            alt=""
            className="imageReveal"
          />
        </div>
      </div>

    </section>
  );
};

export default Zigzag;