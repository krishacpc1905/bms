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
    <footer className="w-full bg-[#292929] px-4 py-6 text-[#8b8b8b]">
      <div className="mx-auto w-full max-w-screen-xl">
        <div className="flex items-center justify-center gap-4">
          <span className="h-px flex-1 bg-[#555555]" aria-hidden="true" />
          <img
            src={footerLogo}
            alt="BookMyScreen"
            className="h-auto w-28 object-contain sm:w-32"
          />
          <span className="h-px flex-1 bg-[#555555]" aria-hidden="true" />
        </div>

        <nav
          className="mt-7 flex flex-wrap items-center gap-3"
          aria-label="Social media links"
        >
          {socialLinks.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#445064] text-sm text-[#c5cbd3] transition-colors hover:bg-[#f84464] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f84464]"
            >
              {createElement(icon, { "aria-hidden": true })}
            </a>
          ))}
        </nav>

        <div className="mt-5 text-center text-[10px] leading-4 sm:text-[11px]">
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
