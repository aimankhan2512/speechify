import React from "react";

const About = () => {
  return (
    <section className="about-therapy">
      <div className="therapy-container autoShow">

        <div className="therapy-left">
          <h2>What Is Speech Therapy?</h2>
          <p className="therapy-desc">
            Speech therapy helps improve communication skills including pronunciation and fluency.
          </p>

          <div className="highlight-box">
            <h3>Why AI Speech Therapy?</h3>
            <p>
              AI provides instant feedback and personalized learning for faster improvement.
            </p>
          </div>
        </div>

        <div className="therapy-right">

          <div className="compare-card traditional">
            <h4>Traditional Method</h4>
            <ul>
              <li>Limited sessions</li>
              <li>Manual feedback</li>
              <li>Slow tracking</li>
            </ul>
          </div>

          <div className="compare-card ai">
            <h4>AI Method</h4>
            <ul>
              <li>24/7 learning</li>
              <li>Instant feedback</li>
              <li>Real-time analytics</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;