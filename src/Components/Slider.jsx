import { useState, useEffect } from "react";
import "../CSS/Slider.css";

function Slider() {
  const slides = [
    {
      title: "Complete Auth Flow 1",
      description:
        "Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions.",
    },
    {
      title: "Complete Auth Flow 2",
      description:
        "Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions.",
    },
    {
      title: "Complete Auth Flow 3",
      description:
        "Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions.",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Next slide
  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Previous slide
  const handlePrevious = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  // Automatic slide change after every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="slider-card">

      <button className="arrow" onClick={handlePrevious}>
        ‹
      </button>

      <div className="slider-content">
        <h2>{slides[currentSlide].title}</h2>

        <p>{slides[currentSlide].description}</p>
      </div>

      <button className="arrow" onClick={handleNext}>
        ›
      </button>

      <div className="dots">
        {slides.map((slide, index) => (
          <span
            key={index}
            className={currentSlide === index ? "active" : ""}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

    </div>
  );
}

export default Slider;