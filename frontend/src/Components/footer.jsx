import React from "react";
import "./footer.css";

const footerLinks = [
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Terms of Service",
    href: "/terms-of-service",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/nalivance",
  },
  {
    label: "Github",
    href: "https://github.com/nalivance",
  },
];

const Footer = () => {
  return (
    <footer className="footer-element">
      <div className="footer-element-left">
        <span id="footer-name">NALIVANCE</span>

          <div>
            <span className="footer-links">
              © 2026 Nalivance. All rights reserved.
            </span>

            <span className="footer-links">
              {/* • Powered by VP Creative Studio */}
            </span>
          </div>
      </div>

      <div className="footer-element-right">
        <ul className="footer-links">
          {footerLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;