import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const images = [
  "/images/bg4.jpg",
  "/images/bg5.jpg",
  "/images/bg6.jpg",
  "/images/bg7.jpg",
];

const HeroSection = () => {
  const [index, setIndex] = useState(0);
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => setIndex((prev) => (prev - 1 + images.length) % images.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % images.length);

  return (
    <section className="relative h-[460px] md:h-[520px] flex items-center text-white overflow-hidden bg-blue-950">
      {/* Background Sliding Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0.25, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${images[index]})` }}
        />
      </AnimatePresence>

      {/* Directional scrim for crisp text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/85 via-gray-950/60 to-gray-950/35" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            Centralized Public Grievance Redressal
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.12] tracking-tight text-white">
            Welcome to the Grievance Redressal Portal
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-200 leading-relaxed max-w-xl">
            A transparent, structured platform to register civic complaints, route
            them to the right department, and track resolution in real time.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to={isLoggedIn ? "/homepage" : "/login"}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ffb703] to-[#fb8500] text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm hover:brightness-105 transition"
            >
              {isLoggedIn ? "Go to Dashboard" : "Lodge a Grievance"}
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/status"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/30 px-5 py-2.5 rounded-lg text-sm font-medium backdrop-blur-xs transition"
            >
              <Search size={15} />
              Track Status
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Minimal Slide Controls */}
      <div className="absolute bottom-5 right-4 sm:right-8 z-10 flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                i === index ? "w-6 bg-white" : "w-2 bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
        <div className="hidden sm:flex items-center gap-1">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="p-1.5 rounded-md bg-black/35 hover:bg-black/55 border border-white/20 text-white cursor-pointer transition"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="p-1.5 rounded-md bg-black/35 hover:bg-black/55 border border-white/20 text-white cursor-pointer transition"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
