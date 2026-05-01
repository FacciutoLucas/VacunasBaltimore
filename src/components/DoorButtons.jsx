import { motion } from "framer-motion";

function DoorCard({ icon, label, target }) {
  const handleClick = (e) => {
    e.preventDefault();
    const el = document.getElementById(target);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.a
      href={`#${target}`}
      className="door"
      onClick={handleClick}
      whileHover={{ y: -4, boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="door-icon" aria-hidden="true">{icon}</span>
      <span className="door-label">{label}</span>
      <svg className="door-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 3l7 7-7 7M17 10H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </motion.a>
  );
}

export default function DoorButtons({ content }) {
  return (
    <div className="doors">
      <DoorCard icon="🩹" label={content.doorVaccines} target="vacunas" />
      <DoorCard icon="📄" label={content.doorRecords} target="registros" />
    </div>
  );
}
