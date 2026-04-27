import React, { useEffect, useState } from "react";
import "./Process.css";

// import your images
import x8 from "../assets/x8.png";
import x9 from "../assets/x9.png";
import x10 from "../assets/x10.png";
import x11 from "../assets/x11.png";

function Process() {
  const images = [x8, x9, x10, x11];
  const [visibleIndex, setVisibleIndex] = useState(-1);

  useEffect(() => {
    let index = -1;

    const interval = setInterval(() => {
      index++;

      if (index > 3) {
        index = 0; // restart animation
      }

      setVisibleIndex(index);
    }, 1000); // 1 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="process-section">

      <h2>Our Proven Process</h2>
      <p>
        A systematic approach to delivering high-quality digital products on time.
      </p>

      <div className="process-cards">
        {images.map((img, i) => (
          <div
            key={i}
            className={`process-card ${
              i <= visibleIndex ? "show" : "hide"
            }`}
          >
            <img src={img} alt={`process-${i}`} />
          </div>
        ))}
      </div>

    </div>
  );
}

export default Process;
