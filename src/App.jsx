import {
  BrainCircuit,
  Briefcase,
  ChevronRight,
  Code2,
  GraduationCap,
  Layers,
  Mail,
  Phone,
  Terminal,
  UserCircle,
} from 'lucide-react';

const PROFILE_LINKS = {
  email: 'mailto:Liorma6@gmail.com',
  phone: 'tel:+9720556690916',
  linkedin: 'https://www.linkedin.com/in/lior-mashiach-0b94921b8/',
  github: 'https://github.com/liorma6',
};

const Github = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.38 6.84 9.74.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 7.01c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.59.69.49A10.18 10.18 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
  </svg>
);

const Linkedin = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.3 8h4.4v15H.3V8Zm7.1 0h4.22v2.05h.06c.59-1.12 2.03-2.3 4.18-2.3 4.47 0 5.3 2.94 5.3 6.77V23h-4.4v-7.52c0-1.79-.03-4.1-2.5-4.1-2.5 0-2.88 1.95-2.88 3.97V23H7.4V8Z" />
  </svg>
);

const sections = ['About', 'Skills', 'Projects', 'Education'];

const skills = [
  {
    title: 'Languages',
    icon: Code2,
    accent: 'text-sky-300',
    items: ['JavaScript', 'Python', 'C++', 'C'],
  },
  {
    title: 'Web Technologies',
    icon: Layers,
    accent: 'text-violet-300',
    items: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
  },
  {
    title: 'AI & Computer Vision',
    icon: BrainCircuit,
    accent: 'text-cyan-300',
    items: ['YOLOv8', 'OpenCV', 'Machine Learning', 'Generative AI APIs'],
  },
  {
    title: 'Tools',
    icon: Terminal,
    accent: 'text-emerald-300',
    items: ['Git', 'Postman', 'Base44'],
  },
];

const projects = [
  {
    title: 'AI-Smart-Crosswalk-Project',
    description: 'Real-time computer vision prototype for pedestrian safety at crosswalks.',
    stack: ['Python', 'YOLO', 'OpenCV', 'Socket.io', 'React', 'Node.js', 'Tailwind CSS'],
    github: 'https://github.com/liorma6/AI-Smart-Crosswalk-Project.git',
    accent: 'from-sky-400 to-cyan-300',
  },
  {
    title: 'SetupAura-AI',
    description: 'Generative AI application for transforming room photos into gaming setups.',
    stack: ['React', 'Node.js', 'Tailwind CSS', 'Generative AI APIs', 'MongoDB'],
    github: 'https://github.com/liorma6/SetupAura-AI.git',
    accent: 'from-violet-400 to-fuchsia-300',
  },
  {
    title: 'Multi-Client Chat Application',
    description: 'Concurrent chat system implementing core network protocols and reliable transmission.',
    stack: ['Python', 'Socket Programming', 'TCP/IP', 'Multithreading'],
    github: 'https://github.com/liorma6/Network-Project.git',
    accent: 'from-emerald-400 to-teal-300',
  },
  {
    title: 'Spam Email Detection System',
    description: 'Machine learning model for classification and filtering of unsolicited emails.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NLP'],
    github: 'https://github.com/liorma6/Spam-Detection-NLP.git',
    accent: 'from-amber-300 to-rose-300',
  },
];

const courses = [
  { name: 'Data Structures', grade: 96 },
  { name: 'Object-Oriented Programming in C++', grade: 94 },
  { name: 'Advanced C Programming Workshop', grade: 95 },
  { name: 'Computer Networks', grade: 97 },
  { name: 'Introduction to Computer Science', grade: 98 },
  { name: 'Introduction to Computer Systems', grade: 100 },
];

const SectionHeading = ({ icon: Icon, eyebrow, title }) => (
  <div className="mb-8 sm:mb-12">
    <div className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
      <Icon size={18} />
      {eyebrow}
    </div>
    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
  </div>
);

const Header = () => (
  <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
      <a href="#top" className="flex items-center gap-2 text-sm font-bold text-white sm:text-base">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 text-sky-300">
          <Terminal size={18} />
        </span>
        Lior Mashiach
      </a>

      <nav className="hidden items-center gap-5 text-sm font-medium text-slate-300 md:flex">
        {sections.map((section) => (
          <a key={section} href={`#${section.toLowerCase()}`} className="transition-colors hover:text-sky-300">
            {section}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <a
          href={PROFILE_LINKS.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn profile"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Linkedin size={18} />
        </a>
        <a
          href={PROFILE_LINKS.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub profile"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Github size={18} />
        </a>
      </div>
    </div>
  </header>
);

const Hero = () => (
  <section id="top" className="relative isolate overflow-hidden px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:48px_48px]" />
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.2),transparent_42%),linear-gradient(180deg,rgba(15,23,42,0)_0%,rgb(15,23,42)_88%)]" />

    <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm font-semibold text-sky-200">
          <BrainCircuit size={17} />
          Computer Science Student | AI-Driven Developer
        </div>
        <h1 className="max-w-4xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
          Lior Mashiach
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          Second-year Computer Science student at HIT (GPA: 94) with a strong passion for AI-driven
          development and problem-solving. Highly motivated and self-taught, with hands-on experience
          in building complex systems.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-3 font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-colors hover:bg-sky-300"
          >
            View Projects
            <ChevronRight size={18} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Contact Me
          </a>
        </div>
      </div>

      <div className="rounded-lg border border-white/10 bg-slate-950/70 p-5 shadow-2xl shadow-slate-950/40">
        <div className="mb-4 flex items-center gap-2 border-b border-white/10 pb-4 text-sm text-slate-400">
          <span className="h-3 w-3 rounded-full bg-rose-400" />
          <span className="h-3 w-3 rounded-full bg-amber-300" />
          <span className="h-3 w-3 rounded-full bg-emerald-400" />
          <span className="ml-2 font-mono">lior.profile</span>
        </div>
        <dl className="grid gap-4 text-sm">
          {[
            ['Focus', 'AI-driven development, full-stack systems, computer vision'],
            ['Education', 'B.Sc Computer Science, HIT college, average grade 94'],
            ['Background', 'Actor, video marketing specialist, IDF EW Technician'],
            ['Top Grade', 'Introduction to Computer Systems: 100'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
              <dt className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">{label}</dt>
              <dd className="mt-2 leading-6 text-slate-200">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="border-y border-white/10 bg-slate-950/55 px-4 py-16 sm:px-6 sm:py-24">
    <div className="mx-auto max-w-6xl">
      <SectionHeading icon={UserCircle} eyebrow="About & Experience" title="Technical thinking shaped by creative range." />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <p className="text-base leading-8 text-slate-300">
            I am focused on Computer Science, AI-driven development, and building practical systems
            that connect strong engineering fundamentals with useful product thinking.
          </p>
          <p className="mt-5 text-base leading-8 text-slate-300">
            Before tech, I built a professional background as an actor in feature films and television,
            plus video marketing work for global brands including McDonald's and Pizza Hut. That path
            developed high-level communication, creative production, and storytelling skills that now
            support how I design interfaces, explain ideas, and build user-centered software.
          </p>
        </div>

        <div className="rounded-lg border border-violet-300/20 bg-violet-300/[0.06] p-6 sm:p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-violet-300/30 bg-violet-300/10 text-violet-200">
            <Briefcase size={24} />
          </div>
          <h3 className="text-xl font-bold text-white">IDF Electronic Warfare Technician</h3>
          <p className="mt-2 font-medium text-violet-200">Israel Air Force</p>
          <p className="mt-4 leading-7 text-slate-300">
            Military service as an IDF Electronic Warfare (EW) Technician, working in a technical
            environment that strengthened troubleshooting, precision, responsibility, and calm
            execution under pressure.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Skills = () => (
  <section id="skills" className="px-4 py-16 sm:px-6 sm:py-24">
    <div className="mx-auto max-w-6xl">
      <SectionHeading icon={Terminal} eyebrow="Skills" title="A practical stack for AI and web systems." />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {skills.map(({ title, icon: Icon, accent, items }) => (
          <article key={title} className="rounded-lg border border-white/10 bg-white/[0.03] p-5 transition-colors hover:bg-white/[0.06]">
            <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-slate-950 ${accent}`}>
              <Icon size={22} />
            </div>
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="rounded-md border border-white/10 bg-slate-950 px-3 py-1.5 text-sm font-medium text-slate-300">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const Projects = () => (
  <section id="projects" className="border-y border-white/10 bg-slate-950/55 px-4 py-16 sm:px-6 sm:py-24">
    <div className="mx-auto max-w-6xl">
      <SectionHeading icon={Code2} eyebrow="Projects" title="Selected work with real repositories." />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-300/40 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-sky-950/50"
          >
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.accent}`} />
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-bold leading-7 text-white sm:text-2xl">{project.title}</h3>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-slate-950 text-slate-300 transition-colors group-hover:text-white hover:border-sky-300/50"
              >
                <Github size={20} />
              </a>
            </div>
            <p className="mt-4 min-h-14 leading-7 text-slate-300">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-md border border-white/10 bg-slate-950/80 px-2.5 py-1 text-xs font-semibold text-slate-300">
                  {tech}
                </span>
              ))}
            </div>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-sky-300 transition-colors hover:text-sky-100"
            >
              Open GitHub Repository
              <ChevronRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const Education = () => (
  <section id="education" className="px-4 py-16 sm:px-6 sm:py-24">
    <div className="mx-auto max-w-6xl">
      <SectionHeading icon={GraduationCap} eyebrow="Education" title="Strong academic foundation at HIT." />

      <div className="rounded-lg border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <div className="flex flex-col gap-5 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-sky-300">2024-2027</p>
            <h3 className="mt-3 text-2xl font-bold text-white">B.Sc in Computer Science</h3>
            <p className="mt-2 text-lg text-slate-300">HIT college</p>
          </div>
          <div className="rounded-lg border border-sky-300/30 bg-sky-300/10 px-4 py-3 text-left md:text-right">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-200">Average Grade</p>
            <p className="text-3xl font-black text-white">94</p>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <div key={course.name} className="flex min-h-20 items-center justify-between gap-4 rounded-lg border border-white/10 bg-slate-950/70 p-4">
              <span className="text-sm font-semibold leading-6 text-slate-200">{course.name}</span>
              <span className="rounded-md bg-sky-300/10 px-2.5 py-1 text-sm font-black text-sky-200">{course.grade}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="border-t border-white/10 bg-slate-950 px-4 py-12 sm:px-6">
    <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
      <div>
        <div className="flex items-center gap-3 text-xl font-bold text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 text-sky-300">
            <Terminal size={20} />
          </span>
          Lior Mashiach
        </div>
        <p className="mt-3 text-sm text-slate-400">Computer Science Student | AI-Driven Developer</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <a href={PROFILE_LINKS.email} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white">
          <Mail size={19} className="text-sky-300" />
          <span className="font-medium">Liorma6@gmail.com</span>
        </a>
        <a href={PROFILE_LINKS.phone} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white">
          <Phone size={19} className="text-emerald-300" />
          <span className="font-medium">+972-0556690916</span>
        </a>
        <a href={PROFILE_LINKS.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white">
          <Linkedin size={19} className="text-blue-300" />
          <span className="font-medium">LinkedIn</span>
        </a>
        <a href={PROFILE_LINKS.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white">
          <Github size={19} className="text-slate-100" />
          <span className="font-medium">GitHub Profile</span>
        </a>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-300 selection:bg-sky-400/30 selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
      </main>
      <Footer />
    </div>
  );
}

export default App;
