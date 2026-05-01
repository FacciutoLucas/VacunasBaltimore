function InfoRow({ label, children }) {
  return (
    <div className="clinic-row">
      <dt className="clinic-label">{label}</dt>
      <dd className="clinic-value">{children}</dd>
    </div>
  );
}

export default function ClinicCard({ clinic, labels, index, content }) {
  const isWalkIn = clinic.appointmentType === "appointment";
  const isAppointmentOnly = clinic.appointmentType === "appointment-only";

  return (
    <div className="clinic-card">
      <div className="clinic-header">
        <div className="clinic-marker">{index + 1}</div>
        <div className="clinic-header-text">
          <h3 className="clinic-name">{clinic.name}</h3>
          <div className="clinic-badges">
            {isAppointmentOnly && (
              <span className="badge badge-appointment">{content.badgeAppointmentOnly}</span>
            )}
            {isWalkIn && (
              <>
                <span className="badge badge-appointment">{content.badgeAppointment}</span>
                <span className="badge badge-walkin">{content.badgeWalkIn}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Quick action: call now */}
      <a href={`tel:${clinic.phoneTel}`} className="quick-call-btn">
        <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M14.5 11.3v1.8a1.2 1.2 0 01-1.3 1.2 11.9 11.9 0 01-5.2-1.8 11.7 11.7 0 01-3.6-3.6A11.9 11.9 0 012.6 3.6 1.2 1.2 0 013.8 2.3h1.8a1.2 1.2 0 011.2 1 7.5 7.5 0 00.4 1.7 1.2 1.2 0 01-.3 1.3l-.8.8a9.6 9.6 0 003.6 3.6l.8-.8a1.2 1.2 0 011.3-.3 7.5 7.5 0 001.7.4 1.2 1.2 0 011 1.2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {content.callNow} — {clinic.phone}
      </a>

      <dl className="clinic-details">
        <InfoRow label={labels.labelFor}>{clinic.for}</InfoRow>

        <InfoRow label={labels.labelAddress}>
          <a
            href={`https://maps.google.com/?q=${clinic.addressQuery}`}
            className="clinic-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {clinic.address}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="external-icon" aria-hidden="true">
              <path d="M11 7.5v3.5a1 1 0 01-1 1H3a1 1 0 01-1-1V4a1 1 0 011-1h3.5M8 2h4v4M6 8l6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </InfoRow>

        {clinic.hours && (
          <InfoRow label={labels.labelHours}>{clinic.hours}</InfoRow>
        )}
        {!clinic.hours && (
          <InfoRow label={labels.labelHours}>{content.callForHours}</InfoRow>
        )}
        <InfoRow label={labels.labelCost}>{clinic.cost}</InfoRow>
        {clinic.spanish && (
          <InfoRow label={labels.labelSpanish}>
            <span className="spanish-badge">{clinic.spanish}</span>
          </InfoRow>
        )}

        {clinic.transit && (
          <InfoRow label={labels.labelTransit}>
            <span className="transit-info">{clinic.transit}</span>
          </InfoRow>
        )}
      </dl>

      {clinic.note && (
        <p className="clinic-note">{clinic.note}</p>
      )}
    </div>
  );
}
