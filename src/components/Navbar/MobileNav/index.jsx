import { NavLink } from 'react-router';
import Logo from '../Logo';
import Socials from '../Socials';
import ThemeToggle from '../ThemeToggle';
import { NAV_LINKS } from '../NavData';

export default function MobileNav() {
  return (
    <div className="mobile-nav">
      {/* Logo on mobile */}
      <Logo mobile />
      
      <div className="m-links">
        {/* === NavLinks Sections Based on 'navData.js' === */}
        {NAV_LINKS.map(({ to, text, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
          >
            {text}
          </NavLink>
        ))}

        {/* Social Links */}
        <Socials className="m-socials" />

        {/* Theme Toggle*/}
        <ThemeToggle />
        </div>
    </div>
  );
}
