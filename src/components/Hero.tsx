import { Download, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero() {
  const resume = profile.resumeUrl;
  return (
    <section id="home" className="grid-bg">
      <div className="wrap grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 motion-safe:animate-pulse" />Open to Full-Time Opportunities
          </p>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-6xl">Hi, I'm Muthuvel Selvaraj.</h1>
          <p className="mt-4 font-display text-xl text-blue sm:text-2xl">Frontend Developer | Angular | Full Stack Development</p>
          <p className="mt-5 max-w-xl text-mist">Software Developer with 2.7 years of experience building modern web applications, enterprise interfaces, reusable components and dynamic form solutions. Passionate about creating meaningful digital experiences and growing as a Full Stack Developer.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn bg-blue text-ink hover:bg-violet" href="#projects">View My Work</a>
            {resume
              ? <a className="btn border border-line" href={resume} download><Download size={18} />Download Resume</a>
              : <a className="btn border border-line" href={`mailto:${profile.email}?subject=Resume%20request`}><Download size={18} />Request Resume</a>}
            <a className="btn border border-line" href="#contact"><Mail size={18} />Contact Me</a>
          </div>
        </div>
        <Identity />
      </div>
    </section>
  );
}

function Identity() {
  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl shadow-blue/10">
      <div className="flex gap-1.5 border-b border-line px-4 py-3 text-xs text-mist">developer.component.ts</div>
      <div className="grid place-items-center py-10">
        <div className="relative grid h-44 w-44 place-items-center" role="img" aria-label="MS monogram">
          <div className="ring absolute inset-0 rounded-full" />
          <div className="absolute inset-[3px] rounded-full bg-ink" />
          <span className="relative font-display text-6xl font-bold">MS</span>
        </div>
      </div>
      <pre aria-hidden="true" className="overflow-x-auto border-t border-line p-4 text-[13px] leading-6 text-mist"><code>
<span className="text-violet">@Component</span>{"({ selector: 'app-muthuvel' })\n"}
<span className="text-violet">export class</span>{" DeveloperComponent {\n  stack = ['Angular', 'TypeScript', 'Node.js'];\n  openToWork = "}<span className="text-blue">true</span>{";\n}"}<span className="caret" />
      </code></pre>
    </div>
  );
}
