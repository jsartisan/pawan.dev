import { PronunciationControl } from './PronunciationControl';

type Project = {
  id?: string | null;
  title: string;
  description: string;
  href: string;
  iconUrl: string;
};

type PortfolioHomeProps = {
  phoneticName: string;
  audioUrl: string;
  name: string;
  introduction: string;
  contactText: string;
  projects?: Project[] | null;
};

export function PortfolioHome({
  phoneticName,
  audioUrl,
  name,
  introduction,
  contactText,
  projects = [],
}: PortfolioHomeProps) {
  const [introLead, introTail = ''] = introduction.split('little details');
  const [contactLead, afterHandle = ''] = contactText.split('@pawankumar2901');
  const [beforeEmail, afterEmail = ''] = afterHandle.split('email');
  const [beforeGitHub, contactEnd = ''] = afterEmail.split('GitHub');

  return (
    <main className="portfolio-shell">
      <div className="portfolio-intro">
        <div className="pronunciation-row">
          <span>{phoneticName}</span>
          <PronunciationControl audioUrl={audioUrl} />
        </div>
        <h1 className="devanagari-name">{name}</h1>
        <div className="intro-copy">
          <p>
            {introLead}
            <em>little details</em>
            {introTail}
          </p>
          <p>
            {contactLead}
            <a href="https://x.com/pawankumar2901" target="_blank" rel="noreferrer">
              @pawankumar2901
            </a>
            {beforeEmail}
            <a href="mailto:pawankumar2901@gmail.com">email</a>
            {beforeGitHub}
            <a href="https://github.com/jsartisan" target="_blank" rel="noreferrer">
              GitHub
            </a>
            {contactEnd}
          </p>
        </div>
      </div>

      <section className="projects-section" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        <div className="projects-grid">
          {projects?.map((project) => (
            <a
              key={project.id ?? project.title}
              className="project-card"
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title}: ${project.description}`}
            >
              <span className="project-stage" aria-hidden="true">
                <span className="project-icon-tile">
                  {/* Original author-owned project mark, retained unchanged. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.iconUrl} alt="" width="28" height="28" />
                </span>
              </span>
              <span className="project-copy">
                <span className="project-title">{project.title}</span>
                <span className="project-description">{project.description}</span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
