import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function CountyClinicCard({ county, content }) {
  const [expanded, setExpanded] = useState(false);
  const listId = "county-locations-list";

  return (
    <div className="county-clinic-card">
      {/* Card header */}
      <div className="county-card-header">
        <div className="county-header-text">
          <h3 className="county-card-title">{county.org}</h3>
          <div className="county-badges">
            <span className="badge badge-immigrant">{content.badgeImmigrantFriendly}</span>
            <span className="badge badge-appointment">{content.badgeAppointmentOnly}</span>
          </div>
        </div>
      </div>

      {/* General info */}
      <p className="county-description">{county.description}</p>

      <dl className="county-meta">
        <div className="clinic-row">
          <dt className="clinic-label">{content.labelCost}</dt>
          <dd className="clinic-value">{county.cost}</dd>
        </div>
        <div className="clinic-row">
          <dt className="clinic-label">{content.labelPhone}</dt>
          <dd className="clinic-value">{county.appointmentInfo}</dd>
        </div>
      </dl>

      {/* Expand/collapse toggle */}
      <button
        className="county-expand-btn"
        aria-expanded={expanded}
        aria-controls={listId}
        onClick={() => setExpanded((v) => !v)}
      >
        <span>{expanded ? content.hideLocations : content.showAllLocations}</span>
        <svg
          className={`expand-chevron${expanded ? " expanded" : ""}`}
          width="18"
          height="18"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Locations list */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={listId}
            key="county-locations"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <ul className="county-locations-list">
              {county.locations.map((loc) => (
                <li key={loc.id} className={`county-location-row${loc.warning ? " has-warning" : ""}`}>
                  <div className="county-location-name">
                    {loc.name}
                    {loc.warning && (
                      <span className="badge badge-warning county-location-warning">
                        {content.badgeWarning}
                      </span>
                    )}
                  </div>

                  <div className="county-location-meta">
                    <a
                      href={`https://maps.google.com/?q=${loc.addressQuery}`}
                      className="clinic-link county-location-address"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {loc.address}
                      <svg width="12" height="12" viewBox="0 0 14 14" fill="none" className="external-icon" aria-hidden="true">
                        <path d="M11 7.5v3.5a1 1 0 01-1 1H3a1 1 0 01-1-1V4a1 1 0 011-1h3.5M8 2h4v4M6 8l6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                    <a href={`tel:${loc.phoneTel}`} className="county-location-phone">
                      {loc.phone}
                    </a>
                  </div>

                  {loc.warning && (
                    <p className="county-location-note county-warning-text">{loc.warning}</p>
                  )}
                  {loc.note && !loc.warning && (
                    <p className="county-location-note">{loc.note}</p>
                  )}
                  {loc.note && loc.warning && (
                    <p className="county-location-note">{loc.note}</p>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
