import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import logo from "../assets/logo.jpeg"; // replace with your logo path

const LoadingScreen = () => {
  const navigate = useNavigate();
  const logoRef = useRef(null);
  const loadingTextRef = useRef(null);
  const dotsRef = useRef([]);

  useEffect(() => {
    // Animate logo
    gsap.from(logoRef.current, {
      opacity: 0,
      scale: 0.5,
      duration: 1.5,
      ease: "back.out(1.7)",
    });

    // Animate loading text
    gsap.from(loadingTextRef.current, {
      opacity: 0,
      y: 20,
      duration: 1,
      ease: "power2.out",
      delay: 0.8,
    });

    // Animate dots in wave
    dotsRef.current.forEach((dot, index) => {
      gsap.to(dot, {
        y: -15,
        scale: 1.3,
        opacity: 1,
        duration: 0.4,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: index * 0.2,
      });
    });

    // Redirect to /signin after 6s
    const timer = setTimeout(() => navigate("/signin"), 6000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative flex flex-col items-center justify-center h-screen bg-gray-100 overflow-hidden">
      {/* Watermark Logo */}
      <img
        ref={logoRef}
        src={logo}
        alt="Logo"
        className="absolute w-[600px] h-[600px] opacity-10 object-contain"
      />

      {/* Loading Text */}
      <p
        ref={loadingTextRef}
        className="text-2xl font-semibold text-gray-700 tracking-wide mb-4"
      >
        Loading...
      </p>

      {/* Bouncing Dots */}
      <div className="flex space-x-3">
        {[...Array(3)].map((_, i) => (
          <span
            key={i}
            ref={(el) => (dotsRef.current[i] = el)}
            className="w-4 h-4 bg-blue-600 rounded-full opacity-50"
          ></span>
        ))}
      </div>
    </div>
  );
};

export default LoadingScreen;
