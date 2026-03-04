import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 IntraPing. All rights reserved.</p>

      <div className="footer-links">
        <span>intraping07@gmail.com</span>
        <span>•</span>
        <a
          href="https://twitter.com/yourhandle"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="IntraPing on Twitter"
        >
          Twitter
        </a>
        <a
          href="https://www.linkedin.com/in/yourprofile"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="IntraPing on LinkedIn"
        >
          LinkedIn
        </a>
        <a
          href="https://www.instagram.com/yourhandle"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="IntraPing on Instagram"
        >
          Instagram
        </a>
      </div>
    </footer>
  );
}
