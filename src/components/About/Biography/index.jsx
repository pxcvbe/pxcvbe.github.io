import { aboutData } from "../AboutData";

export default function AboutBiography() {
  return (
    <>
      {aboutData.biography.map((paragraph, index) => (
        <p
          key={index}
        >
          {paragraph.content.map((item, i) => {
            switch (item.type) {
              case "text":
                return item.value;
              case "strong":
                return <strong key={i}>{item.value}</strong>;
              case "link":
                return (
                  <a
                    key={i}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.text}
                  </a>
                );
              default:
                return null;
            }
          })}
        </p>
      ))}

      <p className="about-closing">
        {aboutData.closing}
      </p>
    </>
  );
}
