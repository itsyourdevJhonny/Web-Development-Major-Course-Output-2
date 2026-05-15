import { motion } from "framer-motion";

import "../styles/hero.css";

function Hero() {
  const scrollToActivities = () => {
    const section = document.getElementById("activities");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.span
          className="hero-badge"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Major Course Output 2
        </motion.span>

        <h1>
          Interactive <span>Group Activity</span> Platform
        </h1>

        <p>
          A structured compilation of completed activities demonstrating applied
          development principles and emerging technologies.
        </p>

        <div className="hero-buttons">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            className="primary-btn"
            onClick={scrollToActivities}
          >
            Explore Activities
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            className="secondary-btn"
          >
            Learn More
          </motion.button>
        </div>
      </motion.div>

      <div className="floating-circle circle1"></div>
      <div className="floating-circle circle2"></div>
      <div className="floating-circle circle3"></div>
    </section>
  );
}

export default Hero;
