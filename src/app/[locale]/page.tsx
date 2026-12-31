import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getLanguage } from "@/lib/dictionaries";
import {
  isLocale,
  localizeTree,
  languageAlternates,
  translate,
} from "@/lib/i18n";
import { CareerStory } from "@/components/career-story";
import { ProjectFigure } from "@/components/project-figure";
import type { FieldId } from "@/content/career-graph";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/interactions";
import { projects } from "@/content/projects";
import { experience, fields, skills } from "@/content/profile";
import { site } from "@/lib/site";
const headlineFields: FieldId[] = ["health", "food", "bank", "chain", "ai"];
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return {
    alternates: { canonical: `/${locale}`, languages: languageAlternates() },
  };
}
export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const language = await getLanguage(locale);
  const headline = translate(
    language,
    "I’ve built software for [clinics], [restaurants], [banks], [blockchains] and [AI].",
  ).split(/[[\]]/);
  return localizeTree(
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: site.fullName,
            alternateName: site.name,
            url: site.url,
            jobTitle: site.title,
            email: site.email,
            sameAs: [site.github, site.linkedin],
            knowsAbout: [
              "Billing systems",
              "API integration",
              "AI infrastructure",
              "Distributed systems",
            ],
            alumniOf: {
              "@type": "CollegeOrUniversity",
              name: "Pontifícia Universidade Católica de Goiás",
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <CareerStory>
        <section className="hero shell" aria-labelledby="hero-title">
          <h1 id="hero-title">
            {headline.map((part, index) =>
              index % 2 ? (
                <span key={part} data-word={headlineFields[(index - 1) / 2]}>
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </h1>
          <p>
            I’m Marcus Girolneto, a senior software engineer. Today I work on
            billing and integrations at Mission Pet Health, and at Lob from
            January 2027.
          </p>
          <div className="hero-actions">
            <Link href="/#contact" className="button button-primary">
              Get in touch
            </Link>
            <a href={site.resume} download className="button">
              Download resume
            </a>
          </div>
        </section>
        <section className="chapters shell" aria-labelledby="fields-title">
          <h2 id="fields-title">Where I’ve worked, and on what</h2>
          {fields.map((field) => (
            <article key={field.id} data-field={field.id}>
              <h3>{field.name}</h3>
              <p>{field.description}</p>
              <p className="field-where">{field.where}</p>
            </article>
          ))}
        </section>
      </CareerStory>
      <section id="about" className="section shell about-section">
        <figure className="portrait">
          <Image
            src="/images/marcus-vinicius-girolneto-sousa.jpg"
            alt={site.fullName}
            width={460}
            height={460}
            sizes="(max-width: 800px) 92vw, 460px"
          />
          <figcaption>
            <strong>{site.fullName}</strong>
            <span>Senior Software Engineer</span>
            <span>Goiás, Brazil · UTC−3</span>
          </figcaption>
        </figure>
        <div className="about-copy">
          <h2>From customer support to leading engineering teams</h2>
          <p>
            I started in technical support, solving problems directly with
            customers. Nine years of engineering later, I have led teams of 6
            and 10 people and built products from the first line of code to
            production.
          </p>
          <p>
            That is still how I work: I talk to the people who have the problem,
            design the system and write the code.
          </p>
        </div>
      </section>
      <section className="section shell results" aria-label="Career highlights">
        <p>
          At Constellation Network I led two teams, cut monthly AWS costs by 68%
          and co-authored a public AI security benchmark that reached 97.4% F1
          at a 1% false-positive rate.
        </p>
        <a className="inline-link" href={site.benchmark}>
          Published benchmark <ArrowRight size={15} />
        </a>
      </section>
      <section id="experience" className="section shell">
        <h2>Experience</h2>
        <div className="job-list">
          {experience.map((job) => (
            <article className="job" key={job.company + job.date}>
              <div>
                <h3>{job.company}</h3>
                <p className="job-role">{job.role}</p>
                <p className="job-date">{job.date}</p>
              </div>
              <div className="job-detail">
                {job.intro && <p>{job.intro}</p>}
                {job.details.length > 0 && (
                  <ul>
                    {job.details.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {job.stack && <p className="job-date">{job.stack}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="work" className="section shell">
        <h2>Projects</h2>
        <ul className="project-grid">
          <li>
            <a href={site.rolecall}>
              <ProjectFigure name="rolecall" />
              <h3>
                Rolecall <ArrowRight size={20} />
              </h3>
              <p>
                Permission tests for AI agents. It runs every role against every
                tool and shows who can make an agent do what, with evidence for
                each result.
              </p>
            </a>
          </li>
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`}>
                <ProjectFigure name={project.slug} />
                <h3>
                  {project.name} <ArrowRight size={20} />
                </h3>
                <p>{project.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="skills" className="section shell skills-section">
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map((group) => (
            <div key={group.name}>
              <dt>{group.name}</dt>
              <dd>{group.items}</dd>
            </div>
          ))}
          <div>
            <dt>Education</dt>
            <dd>
              Computer Engineering, Pontifícia Universidade Católica de Goiás
            </dd>
          </div>
          <div>
            <dt>Working languages</dt>
            <dd>English and Portuguese</dd>
          </div>
        </dl>
      </section>
      <section id="contact" className="contact-section">
        <div className="shell contact-layout">
          <div>
            <h2>Hiring, or have a project to build?</h2>
            <p>
              Tell me about the role or the project. The message goes straight
              to my inbox.
            </p>
            <div className="contact-email">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <CopyEmail />
            </div>
            <a href={site.linkedin}>LinkedIn</a>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>,
    language,
  );
}
