import React from "react";

const Benefits = () => {
  return (
    <section className="benefits-section" style={{ marginTop: "-250px" }}>
      <div className="benefits-container">

        <div className="benefits-image">
          <img
            src="https://images.unsplash.com/photo-1588072432836-e10032774350"
            alt=""
          />
        </div>

        <div className="benefits-content">
          <h2>Designed with Parents in Mind</h2>

          <p className="subtitle">
            A secure, supportive platform to help your child grow confidently.
          </p>

          <ul className="benefits-list">
            <li>✔ Safe & Secure Platform</li>
            <li>✔ No Ads or Distractions</li>
            <li>✔ Personalized Learning</li>
            <li>✔ Track Progress</li>
          </ul>

        </div>

      </div>
    </section>
  );
};

export default Benefits;