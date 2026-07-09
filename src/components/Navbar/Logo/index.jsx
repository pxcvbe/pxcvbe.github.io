import { NavLink } from "react-router-dom";

export default function Logo({ mobile = false }) {
  // If we on mobile window
  if (mobile) {
    return (
      /* --- 'IK' SECTIONS --- */
      <NavLink to="/" className="m-wordmark">
        IK
      </NavLink>
    );
  }
  
  return (
    /* --- 'IVAN K' SECTIONS --- */
    <NavLink to="/" className="cell cell-wordmark">
      <span className="wordmark">
        IVAN
        <br />
        \K.
      </span>
    </NavLink>
  );
}
