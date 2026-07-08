export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>© {new Date().getFullYear()} Vikash Shukla — built with the MERN stack</p>
        <div className="footer-links">
          <a href="https://github.com/vikash853" target="_blank" rel="noreferrer">
            github
          </a>
          <a href="#top">back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
