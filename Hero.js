import React, { useEffect, useState } from "react";

const Hero = () => {

  const text = "Welcome to Speechify — your voice adventure begins here!";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let i = 0;

    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayText((prev) => prev + text[i]);
        i++;
        if (i === text.length) clearInterval(interval);
      }, 70);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="main-sec" style={{display:"flex", marginTop:"4%"}}>
      
      <div style={{width:"55%", padding:"13% 0 0 7%"}}>
        <h1>{displayText}</h1>

        <h4>
          We support children in improving pronunciation and confidence through interactive learning.
        </h4>

        <h5>AI That Helps Kids Speak with Confidence.</h5>

        <button className="btn1">Login to Start</button>
        <button className="btn1">How It Works</button>
      </div>

      <div style={{width:"44%"}}>
        <h3>mascoot</h3>

        <h1 className="welcome">
          {"HELLO".split("").map((l, i) => <span key={i}>{l}</span>)}
        </h1>
      </div>

    </section>
  );
};

export default Hero;