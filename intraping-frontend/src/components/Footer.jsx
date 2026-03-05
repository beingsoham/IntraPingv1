import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">

      <span className="footer-logo">IntraPing</span>

      <p className="footer-copy">© 2026 IntraPing. All rights reserved.</p>

      <ul className="footer-links">
        <li>intraping07@gmail.com</li>
        <a href="https://twitter.com/yourhandle" target="_blank" rel="noopener noreferrer" aria-label="IntraPing on Twitter">Twitter</a>
        <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" aria-label="IntraPing on LinkedIn">LinkedIn</a>
        <a href="https://www.instagram.com/yourhandle" target="_blank" rel="noopener noreferrer" aria-label="IntraPing on Instagram">Instagram</a>
      </ul>

    </footer>
  );
}