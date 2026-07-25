<section className="hero" data-aos="fade-up"></section>
import "./Hero.css";

import { Link } from "react-router-dom";


import { useState, useEffect } from "react";

import { useTheme } from "../context/ThemeContext";

import hero1 from "../assets/images/hero1.png";
import hero2 from "../assets/images/hero2.png";
import hero3 from "../assets/images/hero3.png";
import hero4 from "../assets/images/hero4.png";


function Hero() {

const { theme } = useTheme();
const images = [hero1, hero2, hero3, hero4];

const [currentImage, setCurrentImage] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  }, 4000);

  return () => clearInterval(interval);
}, []);



  return (
    <section
      className="hero"
      style={{
       backgroundImage: `
linear-gradient(
${
  theme === "dark"
    ? "rgba(0,0,0,0.65), rgba(0,0,0,0.65)"
    : "rgba(255,255,255,0.25), rgba(255,255,255,0.25)"
}
),
url(${images[currentImage]})
`,
      }}
    >
      <div className="hero-content">

       <h1>
        Making Every <span>Event</span> Memorable
      </h1>
        <p>
          Wedding • Birthday • Corporate • Engagement • Reception
        </p>

        <div className="hero-buttons">
          <Link to="/contact" className="btn">
             Book Your Event
          </Link>

          <a href="tel:+916356582936" className="btn-outline">
           Call Now
          </a>
        </div>

        <div className="scroll">
          ↓ Scroll Down
        </div>

      </div>
    </section>
  );
}

export default Hero;