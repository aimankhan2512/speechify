import React from "react";

const ProblemSolution = () => {
  return (
    <section className="problem-solution" style={{ marginTop: "-80px" }}>
      <div className="container autoShow">

        <h2 className="section-title">
          Struggling with pronunciation or confidence?
        </h2>

        <div className="problems">

          <div className="problem-card">
            <div className="icon">😟</div>
            <h4>Difficulty with Certain Sounds</h4>
            <p>
              Some children find it challenging to pronounce specific letters or words.
            </p>
          </div>

          <div className="problem-card">
            <div className="icon">🗣️</div>
            <h4>Low Speaking Confidence</h4>
            <p>
              Hesitation and self-doubt can prevent children from expressing themselves.
            </p>
          </div>

          <div className="problem-card">
            <div className="icon">🎤</div>
            <h4>Fear of Public Speaking</h4>
            <p>
              Anxiety during presentations can impact communication growth.
            </p>
          </div>

        </div>

        <div className="solution-box">
          <p>
            Our AI listens, analyzes, and provides instant feedback —
            helping children build clarity and confidence.
          </p>
        </div>

      </div>
    </section>
  );
};

export default ProblemSolution;