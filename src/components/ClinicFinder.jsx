import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function QuizOption({ label, onClick }) {
  return (
    <motion.button
      className="quiz-option"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {label}
    </motion.button>
  );
}

function ResultCard({ clinic, content }) {
  return (
    <div className="quiz-result-card">
      <h4 className="quiz-result-name">{clinic.shortName}</h4>
      <div className="quiz-result-actions">
        <a href={`tel:${clinic.phoneTel}`} className="quiz-action-btn quiz-action-call">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M14.5 11.3v1.8a1.2 1.2 0 01-1.3 1.2 11.9 11.9 0 01-5.2-1.8 11.7 11.7 0 01-3.6-3.6A11.9 11.9 0 012.6 3.6 1.2 1.2 0 013.8 2.3h1.8a1.2 1.2 0 011.2 1 7.5 7.5 0 00.4 1.7 1.2 1.2 0 01-.3 1.3l-.8.8a9.6 9.6 0 003.6 3.6l.8-.8a1.2 1.2 0 011.3-.3 7.5 7.5 0 001.7.4 1.2 1.2 0 011 1.2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {content.finderCallNow}
        </a>
        <a
          href={`https://maps.google.com/?q=${clinic.addressQuery}`}
          className="quiz-action-btn quiz-action-map"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6c0 3.5 4.5 8.5 4.5 8.5s4.5-5 4.5-8.5c0-2.5-2-4.5-4.5-4.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
          </svg>
          {content.finderGetDirections}
        </a>
      </div>
    </div>
  );
}

function CountyResultCard({ county, content }) {
  const handleShowLocations = () => {
    const section = document.getElementById("county-clinics");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      // Also expand the locations list if it's not already open
      setTimeout(() => {
        const expandBtn = section.querySelector(".county-expand-btn");
        const isExpanded = expandBtn?.getAttribute("aria-expanded") === "true";
        if (expandBtn && !isExpanded) expandBtn.click();
      }, 400);
    }
  };

  return (
    <div className="quiz-result-card quiz-result-card--county">
      <h4 className="quiz-result-name">{county.org}</h4>
      <p className="quiz-result-county-info">{county.appointmentInfo}</p>
      <button
        className="quiz-action-btn quiz-action-show"
        onClick={handleShowLocations}
      >
        {content.finderShowLocations}
      </button>
    </div>
  );
}

export default function ClinicFinder({ content }) {
  const [step, setStep] = useState(0); // 0=start, 1=question, 2=result
  const [result, setResult] = useState(null); // "city" | "county" | "all"

  const restart = () => {
    setStep(0);
    setResult(null);
  };

  const cityClínicas = content.clinics.city;
  const county = content.clinics.county;

  return (
    <div className="clinic-finder">
      <h3 className="finder-title">{content.finderTitle}</h3>
      <p className="finder-subtitle">{content.finderSubtitle}</p>

      <div className="quiz-container">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <button className="quiz-start-btn" onClick={() => setStep(1)}>
                {content.finderStart}
              </button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="q1"
              className="quiz-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <p className="quiz-question">{content.finderQ1}</p>
              <div className="quiz-options">
                <QuizOption label={content.finderQ1a} onClick={() => { setResult("city"); setStep(2); }} />
                <QuizOption label={content.finderQ1b} onClick={() => { setResult("county"); setStep(2); }} />
                <QuizOption label={content.finderQ1c} onClick={() => { setResult("all"); setStep(2); }} />
              </div>
            </motion.div>
          )}

          {step === 2 && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="quiz-result">
                <p className="quiz-result-text">
                  {result === "city" && content.finderResultCity}
                  {result === "county" && content.finderResultCounty}
                  {result === "all" && content.finderResultAll}
                </p>

                <div className="quiz-result-cards">
                  {(result === "city" || result === "all") &&
                    cityClínicas.map((clinic) => (
                      <ResultCard key={clinic.id} clinic={clinic} content={content} />
                    ))
                  }
                  {(result === "county" || result === "all") && (
                    <CountyResultCard county={county} content={content} />
                  )}
                </div>

                <button className="quiz-restart" onClick={restart}>
                  {content.finderRestart}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
