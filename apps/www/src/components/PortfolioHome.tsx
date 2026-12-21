import { home, type TextSegment } from '@/data/home';
import { getAllPosts } from '@/lib/blog';
import { PostList } from './PostList';
import { PronunciationControl } from './PronunciationControl';

function Segments({ segments }: { segments: TextSegment[] }) {
  return (
    <>
      {segments.map((segment, i) => {
        if (segment.href) {
          return (
            <a
              key={i}
              href={segment.href}
              {...(segment.external
                ? { target: '_blank', rel: 'noreferrer' }
                : {})}
            >
              {segment.text}
            </a>
          );
        }
        if (segment.emphasis) return <em key={i}>{segment.text}</em>;
        return segment.text;
      })}
    </>
  );
}

export function PortfolioHome() {
  return (
    <main className="portfolio-shell">
      <div className="portfolio-intro">
        <div className="pronunciation-row">
          <span>{home.phoneticName}</span>
          <PronunciationControl audioUrl={home.audioUrl} />
        </div>
        <div className="name-row">
          <h1 className="devanagari-name">{home.name}</h1>
          <img
            className="name-face"
            src="/images/portrait/face.webp"
            alt="Goofy anime-style drawing of Pawan's face"
            width={76}
            height={76}
          />
        </div>
        <div className="intro-copy">
          <p>
            <Segments segments={home.introduction} />
          </p>
          <p>
            <Segments segments={home.contact} />
          </p>
        </div>
      </div>

      <section
        className="experience-section"
        aria-labelledby="experience-title"
      >
        <h2 id="experience-title">{home.experienceHeading}</h2>
        <ol className="experience-list">
          {home.experience.map((job) => (
            <li
              key={`${job.company}-${job.period}`}
              className="experience-item"
            >
              <span className="experience-period">{job.period}</span>
              <div className="experience-copy">
                <p className="experience-title">
                  {job.role}
                  <span className="experience-at"> at </span>
                  {job.href ? (
                    <a href={job.href} target="_blank" rel="noreferrer">
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </p>
                <p className="experience-description">{job.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="projects-section" aria-labelledby="projects-title">
        <h2 id="projects-title">{home.projectsHeading}</h2>
        <div className="projects-grid">
          {home.projects.map((project) => (
            <a
              key={project.title}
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
                <span className="project-description">
                  {project.description}
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="writing-section" aria-labelledby="writing-title">
        <h2 id="writing-title">{home.writingHeading}</h2>
        <PostList posts={getAllPosts()} />
      </section>
    </main>
  );
}
