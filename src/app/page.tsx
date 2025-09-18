"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-black/5 dark:to-white/5">
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-black/10 dark:border-white/10">
        <nav className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <span className="text-lg font-semibold tracking-tight">Saravjit Singh</span>
            <ul className="hidden sm:flex items-center gap-4 text-sm text-black/80 dark:text-white/80">
              <li><a className="hover:underline underline-offset-4" href="#about">About</a></li>
              <li><a className="hover:underline underline-offset-4" href="#experience">Experience</a></li>
              <li><a className="hover:underline underline-offset-4" href="#projects">Projects</a></li>
              <li><a className="hover:underline underline-offset-4" href="#skills">Skills</a></li>
              <li><a className="hover:underline underline-offset-4" href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="flex items-center gap-3">
            <a className="hidden sm:inline-block text-sm border border-black/10 dark:border-white/15 rounded-md px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/5" href="/Resume.txt" target="_blank" rel="noreferrer">Resume</a>
            <a className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5" aria-label="Email" href="mailto:singh.sarav@northeastern.edu">@</a>
            <a className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5" aria-label="LinkedIn" href="https://www.linkedin.com/in/saravjit-singh-7409bb1a9/" target="_blank" rel="noreferrer">in</a>
            <a className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5" aria-label="GitHub" href="https://github.com/singhsaravjit" target="_blank" rel="noreferrer">gh</a>
            <ThemeToggle />
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center reveal show">
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-6xl font-bold leading-tight">Software Engineer</h1>
            <p className="text-base sm:text-lg text-black/70 dark:text-white/70 max-w-prose">React, Next.js, .NET Core — building fast, accessible products. Boston, MA.</p>
            <div className="flex gap-3">
              <a href="#projects" className="px-5 py-2.5 rounded-md text-sm font-medium hover:opacity-90 btn-primary">View Projects</a>
              <a href="#contact" className="px-5 py-2.5 rounded-md border border-black/10 dark:border-white/15 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5">Contact</a>
              <a href="/Resume.txt" target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-md border border-black/10 dark:border-white/15 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5">Resume</a>
            </div>
          </div>
          <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-gradient-to-tr from-black/5 to-black/0 dark:from-white/5 reveal show">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(120,119,198,0.35),transparent_40%),radial-gradient(ellipse_at_bottom_right,rgba(0,168,255,0.35),transparent_40%)]" />
            <img alt="Coder headshot" src="/headshot.svg" className="absolute right-6 bottom-6 w-28 h-28 rounded-full border border-black/10 dark:border-white/10 bg-white/80 dark:bg-black/40 backdrop-blur object-cover" />
          </div>
        </section>

        <section id="about" className="mt-24 grid gap-6 md:grid-cols-3">
          <h2 className="text-xl font-semibold md:col-span-1">About</h2>
          <p className="md:col-span-2 text-black/80 dark:text-white/80">MS CS @ Northeastern (2025–2027). Ex-Q3 Technologies, Altudo, Nvidia. I build reliable, user-first experiences with React, Next.js, and .NET.</p>
        </section>

        <section id="experience" className="mt-16 reveal show">
          <h2 className="text-xl font-semibold mb-6">Experience</h2>
          <div className="grid gap-4">
            <ExpItem role="Software Engineer" company="Q3 Technologies" location="India" dates="Oct 2022 – Dec 2024" bullets={[
              "Maintained and improved Rail Help platform for 5 operators; improved booking reliability for 50k+ passengers.",
              "Built React + .NET Core components; improved content publishing speed by 32% and performance by 25%.",
              "Integrated SonarQube with Docker/Git/Bitbucket; reduced defects by 20% and release time by 15%.",
            ]} />
            <ExpItem role="Software Engineer" company="Altudo" location="India" dates="Jun 2021 – Oct 2022" bullets={[
              "Led SFN website with MVC + Sitecore; reduced release time by 2 hours and improved publish speed by 20%.",
              "Built Sitecore 10.2 site with React + .NET + TS; -30% load time, +18% session duration, WCAG compliance.",
              "Collaborated across Agile teams; delivered 100% projects on time.",
            ]} />
            <ExpItem role="Software Engineering Intern" company="Nvidia" location="India" dates="Jan 2021 – Jun 2021" bullets={[
              "Developed C++ motion-adaptive deinterlacing; -35% artifacts across 4+ pipelines.",
              "Added CUDA parallelism to FFmpeg workflows; 3× faster processing, 60 FPS playback, -50% latency.",
              "Ran 100+ Linux test cycles; +25% reliability to broadcast standards.",
            ]} />
          </div>
        </section>

        <section id="projects" className="mt-16 reveal show">
          <h2 className="text-xl font-semibold mb-6">Projects</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <ProjectCard name="Railway Support System" stack="React, Next.js, .NET, C#" summary="REST API integrations and backend models for 5 UK operators; -25% deployment errors." />
            <ProjectCard name="Altudo Marketing Website" stack="Sitecore 10.2, React, .NET" summary="New Sitecore 10.2 site; -30% load time, +18% session duration." />
            <ProjectCard name="Campus Recruitment Platform" stack="Angular, TypeScript, Java, MySQL" summary="Role-based dashboards with MySQL schemas, procedures, and triggers." />
            <ProjectCard name="C++ Search Engine" stack="C++, Multithreading" summary="Inverted index + TF-IDF; O(log n) query with real-time normalization and snippets." />
          </div>
        </section>

        <section id="skills" className="mt-16 reveal show">
          <h2 className="text-xl font-semibold mb-6">Skills</h2>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            <SkillGroup title="Languages" items="Python, SQL, C, C++, C#, JavaScript, TypeScript, Java, Golang" />
            <SkillGroup title="Frontend" items="React, Next.js, HTML5, CSS3, GraphQL" />
            <SkillGroup title="Backend/Platforms" items=".NET, .NET Core, Node.js, REST APIs, Sitecore (9.3/10.2)" />
            <SkillGroup title="Databases" items="MongoDB, MySQL, SQL Server" />
            <SkillGroup title="Tools" items="Git, Docker, PowerShell, Bitbucket, Jira, Linux, SonarQube" />
          </div>
        </section>

        <section id="contact" className="mt-16 reveal show">
          <h2 className="text-xl font-semibold mb-4">Contact</h2>
          <div className="text-black/80 dark:text-white/80">
            <a className="underline underline-offset-4" href="mailto:singh.sarav@northeastern.edu">singh.sarav@northeastern.edu</a>
            <span className="mx-2">·</span>
            <a className="underline underline-offset-4" href="https://www.linkedin.com/in/saravjit-singh-7409bb1a9/" target="_blank" rel="noreferrer">LinkedIn</a>
            <span className="mx-2">·</span>
            <a className="underline underline-offset-4" href="https://github.com/singhsaravjit" target="_blank" rel="noreferrer">GitHub</a>
        </div>
        </section>
      </main>
      <footer className="border-t border-black/10 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-black/80 dark:text-white/80">
          <div>© {new Date().getFullYear()} Saravjit Singh</div>
          <div className="flex items-center gap-3">
            <a className="underline underline-offset-4" href="mailto:singh.sarav@northeastern.edu">Email</a>
            <span>·</span>
            <a className="underline underline-offset-4" href="https://www.linkedin.com/in/saravjit-singh-7409bb1a9/" target="_blank" rel="noreferrer">LinkedIn</a>
            <span>·</span>
            <a className="underline underline-offset-4" href="https://github.com/singhsaravjit" target="_blank" rel="noreferrer">GitHub</a>
            <span>·</span>
            <a className="underline underline-offset-4" href="/Resume.txt" target="_blank" rel="noreferrer">Resume</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ThemeToggle() {
  return (
    <button
      onClick={() => {
        const root = document.documentElement;
        root.classList.toggle("dark");
      }}
      className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5"
      aria-label="Toggle theme"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-foreground">
        <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

type ExpItemProps = {
  role: string;
  company: string;
  location?: string;
  dates: string;
  bullets: string[];
};

function ExpItem({ role, company, location, dates, bullets }: ExpItemProps) {
  return (
    <div className="rounded-xl border border-black/10 dark:border-white/10 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="font-medium">{role} · {company}{location ? `, ${location}` : ""}</div>
        <div className="text-sm text-black/60 dark:text-white/60">{dates}</div>
      </div>
      <ul className="mt-2 space-y-1 list-disc pl-5 text-sm">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

type ProjectCardProps = { name: string; stack: string; summary: string };
function ProjectCard({ name, stack, summary }: ProjectCardProps) {
  return (
    <div className="rounded-xl border border-black/10 dark:border-white/10 p-4 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
      <div className="font-medium">{name}</div>
      <div className="text-xs text-black/60 dark:text-white/60 mt-0.5">{stack}</div>
      <p className="text-sm mt-2">{summary}</p>
    </div>
  );
}

type SkillGroupProps = { title: string; items: string };
function SkillGroup({ title, items }: SkillGroupProps) {
  return (
    <div className="rounded-xl border border-black/10 dark:border-white/10 p-4">
      <div className="font-medium">{title}</div>
      <div className="text-sm text-black/80 dark:text-white/80 mt-1">{items}</div>
    </div>
  );
}
