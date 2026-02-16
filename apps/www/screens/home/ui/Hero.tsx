import { PronounceName } from "./PronounceName";

const LINKS = [
  { label: "@pawankumar2901", url: "https://x.com/pawankumar2901" },
  { label: "email", url: "mailto:pawankumar2901@gmail.com" },
  { label: "GitHub", url: "https://github.com/jsartisan" },
];

export function Hero() {
  return (
    <>
      <div className="flex flex-col gap-2">
        <p className="text-muted-foreground flex items-center gap-1.5 text-base italic">
          puh · vuhn ku · maar
          <PronounceName />
        </p>
        <h1
          className="text-foreground box-trim text-6xl font-bold leading-tight md:text-6xl"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          पवन कुमार
        </h1>
      </div>

      <div className="text-muted-foreground flex flex-col gap-4 text-base leading-relaxed">
        <p>
          I&apos;m a frontend developer who loves building for the web. I care about the <em>little details</em> that
          make interfaces feel right — smooth interactions, thoughtful motion, and clean code.
        </p>
        <p>
          You can reach me at{" "}
          {LINKS.map((link, i) => (
            <span key={link.label}>
              {i > 0 && (i === LINKS.length - 1 ? " or see my code on " : " and via ")}
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground inline-inline-flex items-center gap-1 underline decoration-1 underline-offset-2"
              >
                <strong>{link.label}</strong>
              </a>
            </span>
          ))}
          .
        </p>
      </div>
    </>
  );
}
