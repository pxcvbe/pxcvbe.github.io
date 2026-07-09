import GitHub from "./IconSocials/GitHub";
import LinkedIn from "./IconSocials/LinkedIn";
import Email from "./IconSocials/Email";

export default function Socials() {
  return (
    <>
      {/* --- SOCIALS BAR SECTIONS --- */}
      {/* GitHub*/}
      <a href="https://github.com/pxcvbe" target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub">
        <GitHub />
      </a>
      {/* LinkedIn*/}
      <a href="https://www.linkedin.com/in/ivan-kurniawan-185b39284/" target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="LinkedIn">
        <LinkedIn />
      </a>
      {/* Email */}
      <a href="mailto:ivankurniawan20020604@gmail.com" target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="Email">
        <Email />
      </a>
    </>
  );
}
