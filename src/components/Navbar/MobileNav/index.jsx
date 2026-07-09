import { NavLink } from 'react-router';
import Logo from '../Logo';
import Socials from '../Socials';
import ThemeToggle from '../ThemeToggle';
import { NAV_LINKS } from '../NavData/navData';

export default function MobileNav() {
  return (
    <div class="mobile-nav">
      {/* Logo on mobile */}
      <Logo mobile />
      
      <div class="m-links">
        {/* === NavLinks Sections Based on 'navData.js' === */}
        {NAV_LINKS.map(({ to, mobileText, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
          >
            {mobileText}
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
