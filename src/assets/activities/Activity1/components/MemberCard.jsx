import { motion } from "framer-motion";

export default function MemberCard({ member, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
      whileHover={{
        scale: 1.05,
        rotate: 1
      }}
      className="member-card"
    >
      <div className="member-icon">
        {member.icon}
      </div>

      <h2>{member.name}</h2>

      <span className="role-badge">
        {member.role}
      </span>

      <div className="member-info">
        <p><strong>Age:</strong> {member.age}</p>
        <p><strong>Course:</strong> {member.course}</p>
      </div>

      <p className="description">
        {member.description}
      </p>
    </motion.div>
  );
}