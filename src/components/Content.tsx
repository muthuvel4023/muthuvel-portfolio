import { experience as x, journey, projects, skills } from '../data/profile';
import Section, { Tags } from './Section';

export default function Content() {
  return (
    <>
      <Section id="about" title="About me">
        <div className="max-w-3xl space-y-4 text-lg text-mist">
          <p>I studied Computer Science and Engineering, and since June 2024 I have been building Angular applications at Particle Black.</p>
          <p>Much of my work is the part of enterprise software people use all day: long forms with real validation rules, data grids, and reusable components that keep screens consistent. I enjoy making complex workflows feel clear.</p>
          <p>I am now extending that frontend base into full-stack development with Node.js, Express and PostgreSQL.</p>
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <article className="border-l-2 border-blue pl-6">
          <h3 className="font-display text-xl font-bold">{x.role}, {x.company}</h3>
          <p className="text-sm text-mist">{x.period}</p>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="my-5 max-w-3xl text-mist">Domain exposure: {x.domains}</p>
          <Tags items={x.tech} />
        </article>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid gap-4 md:grid-cols-2">
          {skills.map((s) => (
            <article key={s.title} className="rounded-xl border border-line bg-panel p-6">
              <h3 className="font-display text-xl font-bold">{s.title}</h3>
              <p className="mb-4 text-sm text-violet">{s.level}</p>
              <Tags items={s.items} />
            </article>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Featured projects">
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.name} className="flex flex-col rounded-xl border border-line bg-panel p-6 transition-colors hover:border-blue">
              <p className="text-sm text-violet">{p.kind}</p>
              <h3 className="mt-1 font-display text-xl font-bold">{p.name}</h3>
              <p className="mt-3 text-mist">{p.text}</p>
              <ul className="my-4 list-disc space-y-1 pl-5 text-sm">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <div className="mt-auto">
                <Tags items={p.tech} />
                <p className="mt-4 flex gap-4 text-sm text-mist">
                  {p.repo && <a className="text-blue underline" href={p.repo} target="_blank" rel="noreferrer">GitHub</a>}
                  {p.demo ? <a className="text-blue underline" href={p.demo} target="_blank" rel="noreferrer">Live demo</a> : p.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="journey" title="Career journey">
        <ol className="grid gap-6 md:grid-cols-3">
          {journey.map((j) => (
            <li key={j.what} className="border-t-2 border-violet pt-4">
              <p className="text-sm text-mist">{j.when}</p>
              <h3 className="font-display text-lg font-bold">{j.what}</h3>
              <p className="text-mist">{j.detail}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
