import { Fragment } from "react";
import { Link } from "react-router";
import {
  PROFILE,
  EDUCATION,
  EXPERIENCE,
  PROJECTS,
  SKILLS,
  CV_DOCS,
  CERTIFICATES,
} from "./PortofolioData";

// PDF ICONS -> todo: make a seperate files next
function PdfIcon() {
  return (
    <svg
      width="16"
      height="16"
      fill="currentColor"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M14 4.5V14a2 2 0 0 1-2 2h-1v-1h1a1 1 0 0 0 1-1V4.5h-2A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v9H2V2a2 2 0 0 1 2-2h5.5zM1.6 11.85H0v3.999h.791v-1.342h.803q.43 0 .732-.173.305-.175.463-.474a1.4 1.4 0 0 0 .161-.677q0-.375-.158-.677a1.2 1.2 0 0 0-.46-.477q-.3-.18-.732-.179m.545 1.333a.8.8 0 0 1-.085.38.57.57 0 0 1-.238.241.8.8 0 0 1-.375.082H.788V12.48h.66q.327 0 .512.181.185.183.185.522m1.217-1.333v3.999h1.46q.602 0 .998-.237a1.45 1.45 0 0 0 .595-.689q.196-.45.196-1.084 0-.63-.196-1.075a1.43 1.43 0 0 0-.589-.68q-.396-.234-1.005-.234zm.791.645h.563q.371 0 .609.152a.9.9 0 0 1 .354.454q.118.302.118.753a2.3 2.3 0 0 1-.068.592 1.1 1.1 0 0 1-.196.422.8.8 0 0 1-.334.252 1.3 1.3 0 0 1-.483.082h-.563zm3.743 1.763v1.591h-.79V11.85h2.548v.653H7.896v1.117h1.606v.638z"
      />
    </svg>
  );
}

// PROJECT LINKS
function ProjectLink({ link }) {
  if (link.internal) {
    return <Link to={link.to}>{link.label}</Link>
  }
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer">
      {link.label}
    </a>
  );
}

/* 
   Why I don't make seperate files to each section,
   It is because i'm too lazy :p 
*/
export default function Portofolio() {
  return (
    <article>
      {/* --- Header Section --- */}
      <header>
        <img src={PROFILE.photo} alt="Foto Profil" className="profile-photo" />
        <h1>{PROFILE.name}</h1>
        <p>
          {PROFILE.email} &nbsp;|&nbsp; {PROFILE.location}
        </p>
        <p>{PROFILE.phone}</p>
      </header>

      {/* --- Pendidikan Section --- */}
      <section>
        <h2>Pendidikan</h2>
        <ul>
          {EDUCATION.map((item) => (
            <li key={item.degree}>
              <strong>{item.degree}</strong>
              <b>{item.school}</b> {item.period}
            </li>
          ))}
        </ul>
      </section>

      {/* --- Pengalaman Section --- */}
      <section>
        <h2>Pengalaman</h2>
        <ul>
          {EXPERIENCE.map((item) => (
            <li key={item.role}>
              <strong>{item.role}</strong>
              <b>{item.organization}</b>
              <br />
              {item.description}
            </li>
          ))}
        </ul>
      </section>

      {/* --- Project Section --- */}
      <section className="project-section">
        <h2>Project</h2>
        <ul>
          {PROJECTS.map((project) => (
            <li key={project.title}>
              <strong>{project.title}</strong>
              {project.links.map((link, i) => (
                <Fragment key={link.label}>
                  {i > 0 && " & "}
                  <ProjectLink link={link} />
                </Fragment>
              ))}
              <br />
              {project.description}
            </li>
          ))}
        </ul>
      </section>

      {/* --- Skills Section --- */}
      <section className="skills-section">
        <h2>Keahlian & Tools</h2>
        <ul>
          {SKILLS.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      {/* --- CV Section --- */}
      <section className="cv-section">
        <h2>Curiculum Vitae</h2>
        <ul>
          {CV_DOCS.map((doc) => (
            <li key={doc.label}>
              <PdfIcon />
              <strong>
                <a href={doc.href} target="_blank" rel="noopener noreferrer">
                  {doc.label}
                </a>
              </strong>
            </li>
          ))}
        </ul>
      </section>

      {/* --- Certificate Section --- */}
      <section className="certificate-section">
        <h2>CERTIFICATE & DOCS</h2>
        <ul>
          {CERTIFICATES.map((cert) => (
            <li key={cert.title}>
              <strong>{cert.organization}</strong>
              {cert.title}
              <br />
              <strong>
                <a href={cert.href} target="_blank" rel="noopener noreferrer">
                  View the docs &rarr;
                </a>
              </strong>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

