import AboutHeader from "./Header";
import AboutBiography from "./Biography";

export default function About() {
  return (
    <article className="about-section about-article">
      {/* --- About Header Section --- */}
      <AboutHeader />
      {/* --- About Biography Section --- */}
      <AboutBiography />
    </article>
  );
}
