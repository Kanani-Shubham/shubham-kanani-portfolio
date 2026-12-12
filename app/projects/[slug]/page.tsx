import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeXml, Globe, LayoutGrid } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { profile } from "@/content/profile";
import screens from "@/content/screens.json";
import { meta, origin } from "@/content/site";
import ProjectGallery from "@/components/ProjectGallery";
import styles from "@/components/Case.module.css";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

function findProject(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

function projectPath(project: Project) {
  return `/projects/${project.slug}/`;
}

export async function generateMetadata({ params }: PageProps) {
  const project = findProject((await params).slug);
  const details = meta(
    `${project.name} · Case study by ${profile.name}`,
    projectPath(project),
    project.summary,
  );
  const cover = `/images/${project.slug}/cover.webp`;
  return {
    ...details,
    openGraph: {
      ...details.openGraph,
      images: [{ url: cover, alt: `${project.name} interface` }],
    },
    twitter: { ...details.twitter, images: [cover] },
  };
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.demo && !project.github) return null;
  return (
    <div className={styles.actions}>
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer">
          <Globe size={18} aria-hidden /> Live demo
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer">
          <CodeXml size={19} aria-hidden /> View code
        </a>
      )}
    </div>
  );
}

function WorkLink() {
  return (
    <Link className={styles.allWork} href="/projects/">
      <LayoutGrid size={16} aria-hidden /> All projects
    </Link>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const project = findProject((await params).slug);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const captions = (screens as Record<string, string[]>)[project.slug] ?? [];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    author: { "@type": "Person", name: profile.name, url: origin },
    url: new URL(projectPath(project), origin).href,
    keywords: project.stack.join(", "),
    image: captions.map(
      (_, i) => new URL(`/images/${project.slug}/${i + 1}.webp`, origin).href,
    ),
    ...(project.demo && { sameAs: project.demo }),
    ...(project.github && {
      workExample: {
        "@type": "SoftwareSourceCode",
        codeRepository: project.github,
      },
    }),
  };

  return (
    <article className={styles.article}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className={styles.breadcrumb}>
        <WorkLink />
        <span>{project.category}</span>
        <span>{project.status}</span>
      </div>
      <div className={styles.intro}>
        <div>
          <h1>{project.name}</h1>
          <p className={styles.tagline}>{project.tagline}</p>
        </div>
        <div>
          <p className={styles.summary}>{project.summary}</p>
          <ProjectLinks project={project} />
        </div>
      </div>

      {captions.length > 0 && (
        <ProjectGallery
          key={project.slug}
          name={project.name}
          slug={project.slug}
          captions={captions}
        />
      )}

      <section className={styles.section} aria-labelledby="brief">
        <h2 id="brief">The brief</h2>
        <div className={styles.copy}>
          <div>
            <h3>The problem</h3>
            <p>{project.problem}</p>
          </div>
          <div>
            <h3>The solution</h3>
            <p>{project.solution}</p>
          </div>
          <div className={styles.wide}>
            <h3>My contribution</h3>
            <p>{project.contribution}</p>
          </div>
        </div>
      </section>

      <section className={styles.system} aria-labelledby="architecture">
        <h2 id="architecture">How it works</h2>
        <ol className={styles.pipeline} aria-label="System workflow">
          {project.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div className={styles.details}>
          <div>
            <h3>Technology stack</h3>
            <ul className={styles.stack}>
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Key features</h3>
            <ul className={styles.features}>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="engineering">
        <h2 id="engineering">Engineering choices</h2>
        <div className={styles.copy}>
          <div>
            <h3>The challenge</h3>
            <p>{project.challenge}</p>
          </div>
          <div>
            <h3>My decision</h3>
            <p>{project.decision}</p>
          </div>
          <div className={styles.outcome}>
            <h3>The result</h3>
            <p>{project.result}</p>
          </div>
          <div>
            <h3>What I learned</h3>
            <p>{project.lesson}</p>
          </div>
          <div>
            <h3>What I’d build next</h3>
            <p>{project.next}</p>
          </div>
        </div>
      </section>

      <nav className={styles.more} aria-label="More projects">
        <Link className={styles.nextLink} href={projectPath(next)}>
          <img
            src={`/images/${next.slug}/cover.webp`}
            loading="lazy"
            alt=""
            width="200"
            height="125"
          />
          <span>
            <span className={styles.label}>Next project</span>
            <strong>{next.name}</strong>
          </span>
        </Link>
        <WorkLink />
      </nav>
    </article>
  );
}
