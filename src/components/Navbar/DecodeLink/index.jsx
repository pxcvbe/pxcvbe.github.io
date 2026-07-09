import { useCallback, useState } from "react";
import { NavLink } from "react-router";
import { useDecodeText } from "../../../hooks/useDecodeText";

export default function DecodeLink({ to, text, ariaLabel, end: matchEnd = false }) {
  const { displayText, begin, end } = useDecodeText(text);
  const [isDecoding, setIsDecoding] = useState(false);

  const handleBegin = useCallback(() => {
    setIsDecoding(true);
    begin();
  }, [begin]);

  const handleEnd = useCallback(() => {
    setIsDecoding(false);
    end();
  }, [end]);
  
  return (
    <NavLink
      to={to}
      end={matchEnd}
      className={({ isActive }) =>
        [
          "cell",
          "cell-link",
          isDecoding && "decoding",
          isActive && "is-active",
        ]
          .filter(Boolean)
          .join(" ")
      }
      aria-label={ariaLabel ?? text}
      onMouseEnter={handleBegin}
      onMouseLeave={handleEnd}
      onFocus={handleBegin}
      onBlur={handleEnd}
    >
      <span className="label" aria-hidden="true">
        <span className="label-text">{displayText}</span>
        <span className="caret" />
      </span>
      <span className="overlay" aria-hidden="true" />
    </NavLink>
  );
}
