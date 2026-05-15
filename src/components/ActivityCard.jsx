import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import "../styles/activityCard.css";

function ActivityCard({ activity }) {
  return (
    <motion.div
      className="activity-card"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      whileHover={{
        y: -15,
        scale: 1.03,
      }}
    >
      <div className="card-glow"></div>

      <div className="card-content">
        <span className="activity-number">
          0{activity.id}
        </span>

        <h2>{activity.title}</h2>

        <p>{activity.desc}</p>

        <Link to={activity.link}>
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
          >
            Open Activity →
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}

export default ActivityCard;