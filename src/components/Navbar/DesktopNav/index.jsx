import { NavLink } from 'react-router-dom'

import Logo from '../Logo';
import Socials from '../Socials';
import ThemeToggle from '../ThemeToggle';

import navItems from '../NavData/navData';

export default function DesktopNav() {
  return (
    <>
      <nav className="term-nav" aria-label="Primary">
        {/* Logo */}
        <Logo />

        {/* === NavLinks Sections Based on 'navData.js' === */}
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className="cell cell-link"
            aria-label="Home"
          >
            <span className="label" aria-hidden="true">
              <span className="label-text">
                {item.label}
              </span>
              
              <span className="caret" />
            </span>
            
            <span className="overlay" aria-hidden="true" />
          </NavLink>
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
    </>
  );
}
