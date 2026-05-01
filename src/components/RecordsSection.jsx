import { motion } from "framer-motion";

export default function RecordsSection({ content }) {
  return (
    <section id="registros" className="section section-records">
      <div className="container">
        <h2 className="section-title">{content.recordsTitle}</h2>
        <p className="section-intro">{content.recordsIntro}</p>

        <motion.a
          className="records-cta"
          href="https://myirmobile.com/"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02, boxShadow: "0 8px 30px rgba(0, 89, 214, 0.3)" }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="records-cta-icon" aria-hidden="true">👉</span>
          <span>{content.recordsCta}</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="records-cta-arrow" aria-hidden="true">
            <path d="M5 10h10M11 6l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.a>

        <p className="records-note">{content.recordsNote}</p>

        <p className="fallback">
          {content.recordsFallback}{" "}
          <a href={`tel:${content.recordsPhoneTel}`} className="fallback-phone">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="phone-icon" aria-hidden="true">
              <path d="M14.5 11.3v1.8a1.2 1.2 0 01-1.3 1.2 11.9 11.9 0 01-5.2-1.8 11.7 11.7 0 01-3.6-3.6A11.9 11.9 0 012.6 3.6 1.2 1.2 0 013.8 2.3h1.8a1.2 1.2 0 011.2 1 7.5 7.5 0 00.4 1.7 1.2 1.2 0 01-.3 1.3l-.8.8a9.6 9.6 0 003.6 3.6l.8-.8a1.2 1.2 0 011.3-.3 7.5 7.5 0 001.7.4 1.2 1.2 0 011 1.2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {content.recordsPhone}
          </a>
        </p>
      </div>
    </section>
  );
}
