import GitHubIcon from "./IconSocials/GitHub"
import LinkedInIcon from "./IconSocials/LinkedIn"
import EmailIcon from "./IconSocials/Email"
import { SOCIAL_LINKS } from "../NavData/navData";

const ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: EmailIcon,
}

export default function Socials({ className = "icons" }) {
  return (
    <span className={className}>
      {SOCIAL_LINKS.map(({ id, href, label }) => {
        const Icon = ICONS[id];
        const isExternal = id !== "email";

        return (
          <a
            key={id}
            href={href}
            title={label}
            aria-label={label}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
          >
            <Icon />
          </a>
        )
      })}
    </span>
  );
}
