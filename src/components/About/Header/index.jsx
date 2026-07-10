import { aboutData } from "../AboutData";

export default function AboutHeader() {
  return (
    <>
      <h1 className="about-title">
        {aboutData.title}
      </h1>

      <p className="about-intro">
        {aboutData.intro}
      </p>
    </>
  );
}
