export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">KSI</div>
        <p className="footer-tagline">Olajide &ldquo;JJ&rdquo; Olatunji · London, UK</p>
        <div className="footer-divider" />
        <p className="footer-quote">
          &ldquo;The loudest voice in the room is only as powerful as the actions behind it.&rdquo;
        </p>
        <p className="footer-note">
          Fan-made website · Not affiliated with KSI · All info sourced from public records · © {year}
        </p>
      </div>
    </footer>
  );
}
