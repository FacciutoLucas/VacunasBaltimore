export default function Hero({ content }) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          <span>{content.lang === "es" ? "Recurso comunitario gratuito" : "Free community resource"}</span>
        </div>

        <h1 className="hero-title">{content.heroTitle}</h1>
        <p className="hero-subtitle">{content.heroSubtitle}</p>
      </div>
    </section>
  );
}
