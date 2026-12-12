import { createElement } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import footerLogo from "../../assets/main-icon-white.png";
import "./css/footer.css";
import adds from "../../assets/ads1.png"; 


const socialLinks = [
  { label: "Facebook", href: "#", icon: FaFacebookF },
  { label: "Twitter", href: "#", icon: FaTwitter },
  { label: "Instagram", href: "#", icon: FaInstagram },
  { label: "YouTube", href: "#", icon: FaYoutube },
  { label: "Pinterest", href: "#", icon: FaPinterestP },
  { label: "LinkedIn", href: "#", icon: FaLinkedinIn },
];

const Footer = () => {
  return (
    <footer className="site-footer">
      {/* Advertisement displayed above the footer content. */}
      <div className="site-footer__ad-wrapper">
        <img src={adds} alt="Advertisement" className="site-footer__ad" />
      </div>

      <div className="site-footer__inner">
        <div className="site-footer__brand-row">
          <span className="site-footer__line" aria-hidden="true" />
          <img
            src={footerLogo}
            alt="BookMyScreen"
            className="site-footer__logo"
          />
          <span className="site-footer__line" aria-hidden="true" />
        </div>

        <nav
          className="site-footer__socials"
          aria-label="Social media links"
        >
          {socialLinks.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="site-footer__social-link"
            >
              {createElement(icon, { "aria-hidden": true })}
            </a>
          ))}
        </nav>

        <div className="site-footer__legal">
          <p>
            Copyright {new Date().getFullYear()} © BookMyScreen Pvt. Ltd. All
            Rights Reserved.
          </p>
          <p>
            The content and images used on this site are copyright protected
            and copyrights vest with the respective owners. The usage of the
            content and images on this website is intended to promote the works
            and no endorsement of the artist shall be implied.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
