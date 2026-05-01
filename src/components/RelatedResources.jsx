export default function RelatedResources({ content }) {
  if (!content.relatedResources?.length) return null;

  return (
    <section className="related-resources" aria-label={content.relatedTitle}>
      <div className="container">
        <h2 className="section-title">{content.relatedTitle}</h2>
        <div className="related-resources-list">
          {content.relatedResources.map((resource) => (
            <div key={resource.id} className="related-resource-card">
              <div className="related-resource-header">
                <h3 className="related-resource-name">{resource.name}</h3>
                {resource.notVaccines && (
                  <span className="related-not-vaccines">{resource.notVaccines}</span>
                )}
              </div>

              <p className="related-resource-description">{resource.description}</p>

              <dl className="related-resource-details">
                {resource.address && (
                  <div className="clinic-row">
                    <dt className="clinic-label">{content.labelAddress}</dt>
                    <dd className="clinic-value">
                      <a
                        href={`https://maps.google.com/?q=${resource.addressQuery}`}
                        className="clinic-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {resource.address}
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="external-icon" aria-hidden="true">
                          <path d="M11 7.5v3.5a1 1 0 01-1 1H3a1 1 0 01-1-1V4a1 1 0 011-1h3.5M8 2h4v4M6 8l6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    </dd>
                  </div>
                )}
                {resource.phone && (
                  <div className="clinic-row">
                    <dt className="clinic-label">{content.labelPhone}</dt>
                    <dd className="clinic-value">
                      <a href={`tel:${resource.phoneTel}`} className="clinic-phone-link">
                        {resource.phone}
                      </a>
                    </dd>
                  </div>
                )}
                {resource.spanish && (
                  <div className="clinic-row">
                    <dt className="clinic-label">{content.labelSpanish}</dt>
                    <dd className="clinic-value">
                      <span className="spanish-badge">{resource.spanish}</span>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
