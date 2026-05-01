export default function Header({ content, onToggleLang }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <span className="site-name">VacunasBaltimore</span>
        <nav className="lang-toggle" aria-label={content.lang === "es" ? "Idioma" : "Language"}>
          <button
            className={`lang-btn ${content.lang === "en" ? "active" : ""}`}
            onClick={() => onToggleLang("en")}
            aria-current={content.lang === "en" ? "page" : undefined}
          >
            English
          </button>
          <button
            className={`lang-btn ${content.lang === "es" ? "active" : ""}`}
            onClick={() => onToggleLang("es")}
            aria-current={content.lang === "es" ? "page" : undefined}
          >
            Español
          </button>
        </nav>
      </div>
    </header>
  );
}
