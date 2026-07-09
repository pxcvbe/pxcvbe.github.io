import { NavLink } from 'react-router-dom'

import Logo from '../Logo';
import Socials from '../Socials';
import ThemeToggle from '../ThemeToggle';

import navItems from '../NavData/navData';

export default function MobileNav() {
  return (
    <div class="mobile-nav">
      {/* Logo on mobile */}
      <Logo mobile />
      
      <div class="m-links">

        {/* === NavLinks Sections Based on 'navData.js' === */}
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}

        {/* Social Links */}
        <span class="m-socials">
           <Socials mobile />
        </span>

        {/* Theme Toggle*/}
        <ThemeToggle />
        
        </div>
    </div>
  );
}
