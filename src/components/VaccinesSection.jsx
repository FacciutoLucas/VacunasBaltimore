import ClinicCard from "./ClinicCard";
import ClinicFinder from "./ClinicFinder";
import CountyClinicCard from "./CountyClinicCard";

export default function VaccinesSection({ content }) {
  const labels = {
    labelFor: content.labelFor,
    labelAddress: content.labelAddress,
    labelPhone: content.labelPhone,
    labelHours: content.labelHours,
    labelCost: content.labelCost,
    labelSpanish: content.labelSpanish,
    labelTransit: content.labelTransit,
  };

  return (
    <section id="vacunas" className="section">
      <div className="container">
        <h2 className="section-title">{content.vaccinesTitle}</h2>
        <p className="section-intro">{content.vaccinesIntro}</p>

        {/* Clinic finder */}
        <ClinicFinder content={content} />

        {/* Baltimore City clinics */}
        <div className="region-section">
          <h3 className="region-title">{content.regionCity}</h3>
          <div className="clinics-grid">
            {content.clinics.city.map((clinic, i) => (
              <ClinicCard key={clinic.id} clinic={clinic} labels={labels} index={i} content={content} />
            ))}
          </div>
        </div>

        {/* Baltimore County clinics */}
        <div id="county-clinics" className="region-section">
          <h3 className="region-title">{content.regionCounty}</h3>
          <CountyClinicCard county={content.clinics.county} content={content} />
        </div>

        {/* School requirements */}
        <div className="subsection">
          <h3 className="subsection-title">{content.schoolTitle}</h3>
          <p>{content.schoolText}</p>
          <a
            className="cta-link"
            href="https://health.maryland.gov/phpa/OIDEOR/IMMUN/Pages/School-and-Daycare-Immunization-Requirements.aspx"
            target="_blank"
            rel="noopener noreferrer"
          >
            {content.schoolLink}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="external-icon" aria-hidden="true">
              <path d="M11 7.5v3.5a1 1 0 01-1 1H3a1 1 0 01-1-1V4a1 1 0 011-1h3.5M8 2h4v4M6 8l6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          {content.schoolTimeline && <p className="timeline-note">{content.schoolTimeline}</p>}
          {content.schoolNote && <p className="muted">{content.schoolNote}</p>}
        </div>

        {/* Vaccine requirements by age */}
        <div className="subsection">
          <h3 className="subsection-title">{content.ageTitle}</h3>
          <p>{content.ageText}</p>
          <a
            className="cta-link"
            href={content.ageLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content.ageLink}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="external-icon" aria-hidden="true">
              <path d="M11 7.5v3.5a1 1 0 01-1 1H3a1 1 0 01-1-1V4a1 1 0 011-1h3.5M8 2h4v4M6 8l6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          {content.ageNote && <p className="muted">{content.ageNote}</p>}
        </div>

        {/* What to bring */}
        <div className="subsection">
          <h3 className="subsection-title">{content.bringTitle}</h3>
          <ul className="checklist">
            {content.bringItems.map((item, i) => (
              <li key={i} className="checklist-item">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="check-icon" aria-hidden="true">
                  <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {item}
              </li>
            ))}
          </ul>
          {content.bringNoId && (
            <div className="callout callout-reassure">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="callout-icon" aria-hidden="true">
                <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 6v4M10 13h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <p>{content.bringNoId}</p>
            </div>
          )}
        </div>

        {/* What to expect + tips */}
        <div className="subsection">
          <h3 className="subsection-title">{content.expectTitle}</h3>
          <p>{content.expectText}</p>

          {content.expectTips && (
            <div className="tips-box">
              <h4 className="tips-title">{content.expectTipsTitle}</h4>
              <ul className="tips-list">
                {content.expectTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
