import React, { useState, useEffect } from "react";
import "./App.css";

function MouseTracker() {
  const [coords, setCoords] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleMouseMove = (event) => {
      setCoords({
        x: event.clientX,
        y: event.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="tracker-container">
      <div className="tracker-content">
        <h1>Mouse Tracker</h1>

        <p>Move your mouse anywhere on the screen.</p>

        <div className="coordinates">
          <div className="coordinate-box">
            <h2>Mouse X</h2>
            <span>{coords.x}px</span>
          </div>

          <div className="coordinate-box">
            <h2>Mouse Y</h2>
            <span>{coords.y}px</span>
          </div>
        </div>

        <p className="status">
          <span className="status-dot"></span>
          
        </p>
      </div>

      <div
        className="mouse-indicator"
        style={{
          left: `${coords.x}px`,
          top: `${coords.y}px`,
        }}
      />
    </div>
  );
}

export default MouseTracker;

