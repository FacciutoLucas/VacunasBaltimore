export default function Footer({ content }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>{content.footer}</p>
        {content.lastVerified && (
          <p className="last-verified">{content.lastVerified}</p>
        )}
      </div>
    </footer>
  );
}
