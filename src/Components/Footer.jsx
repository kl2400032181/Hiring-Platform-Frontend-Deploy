const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <article>
          <h3>ProConnect</h3>
          <p>The trusted platform connecting users with verified professionals.</p>
        </article>

        <article>
          <h4>For Users</h4>
          <ul>
            <li>How It Works</li>
            <li>Browse Professionals</li>
            <li>Book Services</li>
            <li>Help Center</li>
          </ul>
        </article>

        <article>
          <h4>For Professionals</h4>
          <ul>
            <li>Join as Pro</li>
            <li>Manage Services</li>
            <li>Client Communication</li>
            <li>Growth Resources</li>
          </ul>
        </article>

        <article>
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Careers</li>
            <li>Contact</li>
            <li>Privacy</li>
          </ul>
        </article>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 ProConnect. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;