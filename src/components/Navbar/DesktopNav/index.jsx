import DecodeLink from '../DecodeLink';
import Logo from '../Logo';
import Socials from '../Socials';
import ThemeToggle from '../ThemeToggle';
import { NAV_LINKS } from '../NavData/navData';

export default function DesktopNav() {
  return (
    <nav className="term-nav" aria-label="Primary">
      {/* Logo */}
      <Logo />

      {/* === NavLinks Sections Based on 'navData.js' === */}
      {NAV_LINKS.map(({ to, text, ariaLabel, end }) => (
        <DecodeLink
          key={to}
          to={to}
          text={text}
          ariaLabel={ariaLabel}
          end={end}
        />
      ))}

      {/* Social Links */}
      <div className="cell cell-socials">
        <span className="cell-heading">Socials</span>
        <span class="icons">
          <Socials />
        </span>
      </div>

      {/* Theme Toggle */}
      <div className="cell cell-theme">
        <span className="cell-heading">THEME</span>
        <ThemeToggle />
      </div>
    </nav>
  );
}
