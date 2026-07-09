import { NavLink } from 'react-router-dom'

export default function NavLinks() {
  return (
    <>
      {/* --- PORTOFOLIO SECTIONS --- */}
      <NavLink to="/portofolio" className="cell cell-link" data-decode="PORTOFOLIO" aria-label="Portfolio">
        <span className="label" aria-hidden="true"><span className="label-text">PORTOFOLIO</span><span className="caret"></span></span>
        <span className="overlay" aria-hidden="true"></span>
      </NavLink>
    </>
  );
}
