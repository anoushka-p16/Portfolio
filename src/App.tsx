import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CalendarDays,
  Camera,
  ChevronLeft,
  ChevronRight,
  Code2,
  Dumbbell,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Heart,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Sparkles,
  Star,
  Utensils,
  X,
  type LucideIcon,
} from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import meImg from "./components/images/me.jpeg";
import artAnalyzeImg from "./components/images/artanalyze.png";
import igaImg from "./components/images/iga.png";
import filmImg from "./components/images/filmy.png";
import jpmcLogo from "./components/images/jpmclogo.png";
import inoLogo from "./components/images/inologo.png";
import ncsuLogo from "./components/images/ncsulogo.png";

const navigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "leadership", label: "Leadership" },
  { id: "beyond", label: "Beyond CS" },
  { id: "contact", label: "Contact" },
];

const skillGroups = [
  { label: "Languages", skills: ["JavaScript", "TypeScript", "Python", "Java", "C"] },
  { label: "Frontend", skills: ["React", "Next.js", "HTML/CSS", "Tailwind CSS"] },
  { label: "Backend & Data", skills: ["Node.js", "SQL", "MongoDB"] },
  { label: "Tools & Cloud", skills: ["Git", "Docker", "AWS"] },
];

const projects = [
  {
    title: "Code for Good - International Girls Academy",
    description: "An engagement platform for the International Girls Academy, enabling 2K+ users to access programs, register for events, and track progress.",
    image: igaImg,
    tags: ["Retrieval-Augmented Generation (RAG)", "Next.js", "TypeScript", "Supabase"],
    github: "#",
    demo: "#",
  },
  {
    title: "ArtAnalyze",
    description: "A computer vision + machine learning platform that estimates an artwork's style, difficulty, materials, and time to recreate.",
    image: artAnalyzeImg,
    tags: ["Python", "Uvicorn", "OpenCV", "PyTorch", "Pillow"],
    github: "#",
    demo: "#",
  },
  {
    title: "PayRisk",
    description: "A fraud-detection model that improves payment-risk flagging accuracy and explains its decisions.",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBsYXB0b3B8ZW58MXx8fHwxNzYxMzIxNjY1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Python", "XGBoost", "SHAP", "SQL", "Pandas", "NumPy", "Scikit-learn"],
    github: "#",
    demo: "#",
  },
  {
    title: "FilmFind",
    description: "A social movie platform, enabling users to explore, review, and curate watchlists while receiving ML-powered film recommendations based on their activity.",
    image: filmImg,
    tags: ["Flask", "RESI API", "React", "SQL"],
    github: "#",
    demo: "#",
  },
  {
    title: "MenteeSync",
    description: "An automated scheduling system, streamlining coordination for 200+ engineering students.",
    image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzYxMzE4MDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Google Calendar API", "SMTP", "Python", "Stripe"],
    github: "#",
    demo: "#",
  },
];

const experiences = [
  {
    company: "JPMorgan Chase & Co.",
    position: "Software Engineering Intern",
    logo: jpmcLogo,
    projectTitle: "Fault Injection & Dependency Agent",
    location: "New York, NY",
    period: "Jun - Aug 2026",
    summary: "Built an AWS chaos-engineering pipeline and dependency-graph agent to automate resilience testing and accelerate root-cause analysis.",
    metrics: [
      { value: "70%", label: "Less manual validation" },
      { value: "35×", label: "Faster root-cause analysis" },
      { value: "100+", label: "AWS resources mapped" },
      { value: "10K+", label: "Requests tested per minute" },
    ],
    technologies: ["AWS", "AWS Lambda", "DNS", "EC2"],
  },
  {
    company: "iNovate Solutions",
    position: "Software Engineering Intern",
    logo: inoLogo,
    projectTitle: "RAG Assistant",
    location: "Herndon, VA",
    period: "May - Aug 2025",
    summary: "Developed an AI-powered document assistant with a FastAPI backend and React dashboard for document retrieval, query tracking, and user feedback.",
    metrics: [
      { value: "500+", label: "Documents indexed" },
      { value: "60%", label: "Improved retrieval accuracy" },
    ],
    technologies: ["RAG", "Azure OpenAI", "Cognitive Search", "FastAPI", "CosmosDB", "React"],
  },
  {
    company: "NC State University",
    position: "Machine Learning Research",
    logo: ncsuLogo,
    projectTitle: "Anticancer Drug Discovery",
    location: "Raleigh, NC",
    period: "Oct 2024 - Jan 2026",
    summary: "Developed a bioinformatics pipeline to cluster protein sequences, identify biosynthetic gene clusters, and support downstream machine learning modeling for anticancer drug discovery.",
    metrics: [
      { value: "20K", label: "Protein sequences clustered" },
      { value: "10+", label: "Genomic datasets analyzed" },
      { value: "80%", label: "Less data preparation time" },
    ],
    technologies: ["BLASTP", "MCL", "Machine learning"],
  },
];

const extracurriculars = [
  {
    title: "Lead Engineer Mentor",
    organization: "ASCEND Engineering Program",
    period: "2024 - Present",
    description: [
      "Led review sessions across 5+ core engineering courses, achieving a 15% improvement in mentees' self-assessed proficiency.",
      "Directed technical workshops and outreach initiatives, connecting 200+ students with career resources, research, and STEM pathways.",
    ],
  },
  {
    title: "Pediatric Clinical Shadow",
    organization: "Healthy Kidz Pediatrics",
    period: "2023 - 2025",
    description: [
      "Shadowed pediatric physicians during annual wellness exams, vaccinations, and urgent care visits for patients ages 1-17.",
      "Reviewed symptom charts and studied pediatric conditions to better understand clinical reasoning and diagnosis.",
      "Gained exposure to medical documentation, insurance coding, and billing practices.",
    ],
  },
  {
    title: "Fundraising Coordinator",
    organization: "Nrityangan Classical Dance Academy",
    period: "2023-Present",
    description: [
      "Conducted donor outreach and secured contributions through annual charity dance recitals supporting Maiti Nepal and Treehouse Children's Advocacy Center.",
      "Contributed to fundraising efforts exceeding $40,000 to support survivors of human trafficking and child abuse.",
    ],
  },
  {
    title: "Art Instructor",
    organization: "Independent Art Instruction",
    period: "2024-2025",
    description: [
      "Taught acrylic painting to students ages 6-16, covering color mixing, blending, brushwork, and shading.",
      "Adapted instruction to different ages and skill levels while encouraging students to develop their own styles.",
    ],
  },
];

const interests = [
  { icon: BookOpen, name: "Reading", description: "I'm a big fan of thrillers and plot twists. The Silent Patient is one of my favorites." },
  { icon: Utensils, name: "Food", description: "A vegetarian on a mission to find good food everywhere I go. You can find my latest on Beli @anoushka101 !" },
  { icon: Globe, name: "Travel", description: "My favorite thing is experiencing new cultures through their food, little shops, and everyday life. I've had the chance to explore Japan, Mexico, England, India, and the UAE." },
  { icon: Dumbbell, name: "Fitness", description: "I love staying active, whether its spending time at the gym or playing pickleball on a warm afternoon." },
  { icon: Camera, name: "Memory Keeping", description: "I have a habit of saving photos and little keepsakes from new experiences. I love putting them together in scrapbooks." },
];

function SectionHeading({
  icon: Icon,
  children,
  id,
}: {
  icon: LucideIcon;
  children: string;
  id: string;
}) {
  return (
    <div className="mb-10 flex items-center gap-3 md:mb-12">
      <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.7} />
      <h2 id={id} className="font-heading text-2xl font-semibold text-foreground md:text-3xl">
        {children}
      </h2>
    </div>
  );
}

function isRealLink(link?: string) {
  return Boolean(link && link !== "#");
}

export default function App() {
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true });
  const [selectedProject, setSelectedProject] = useState(0);
  const [projectSnapCount, setProjectSnapCount] = useState(0);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);

        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    const updateSelectedProject = () => {
      setSelectedProject(emblaApi.selectedScrollSnap());
      setProjectSnapCount(emblaApi.scrollSnapList().length);
    };

    updateSelectedProject();
    emblaApi.on("select", updateSelectedProject);
    emblaApi.on("reInit", updateSelectedProject);

    return () => {
      emblaApi.off("select", updateSelectedProject);
      emblaApi.off("reInit", updateSelectedProject);
    };
  }, [emblaApi]);

  return (
    <div className="site-shell min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111113]/90 backdrop-blur-xl">
        <nav aria-label="Main navigation" className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <a className="inline-flex items-center gap-2 font-heading text-lg font-semibold text-foreground" href="#top" aria-label="Anoushka, home">
            <Sparkles aria-hidden="true" className="h-4 w-4 text-primary" />
            anoushka<span className="text-primary">.</span>
          </a>
          <div className="hidden items-center gap-5 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? "location" : undefined}
                className={`nav-link relative py-2 text-sm transition-colors ${activeSection === item.id ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                {item.label}
                <span aria-hidden="true" className={`absolute inset-x-0 -bottom-px h-px bg-primary transition-transform ${activeSection === item.id ? "scale-x-100" : "scale-x-0"}`} />
              </a>
            ))}
          </div>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:hidden"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
          <div id="mobile-navigation" hidden={!mobileMenuOpen} className="absolute inset-x-0 top-full border-b border-white/10 bg-[#111113] px-5 py-3 shadow-xl lg:hidden">
              <div className="grid grid-cols-2 gap-x-5 gap-y-1">
                {navigation.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={activeSection === item.id ? "location" : undefined}
                    className={`rounded-full px-3 py-2.5 text-sm transition-colors hover:bg-primary/10 ${activeSection === item.id ? "text-primary" : "text-muted-foreground"}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section border-b border-white/5">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div className="order-2 max-w-2xl lg:order-1">
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-primary/[0.08] px-3.5 py-2 text-xs font-medium text-primary">
                <Star aria-hidden="true" className="h-3.5 w-3.5 fill-primary/80" />
                SOFTWARE ENGINEER
              </div>
              <h1 className="font-heading text-5xl font-medium leading-[1.06] text-foreground sm:text-6xl md:text-7xl">
                Hi! I&apos;m<br />
                <span className="name-gradient">Anoushka</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                A passionate software engineer with a love for problem-solving and building creative solutions that work end to end.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="pill-action inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-[#241018] shadow-[0_6px_22px_rgba(244,114,182,0.17)] hover:bg-[#fb91c4] hover:shadow-[0_8px_28px_rgba(244,114,182,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="mailto:anoushka.piduru@gmail.com">
                  <Mail aria-hidden="true" className="h-4 w-4" />
                  Get in Touch
                </a>
                <a className="pill-action inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-white/[0.025] px-5 py-2.5 text-sm font-medium text-foreground hover:border-primary/50 hover:bg-primary/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="https://github.com/anoushka-p16" target="_blank" rel="noopener noreferrer">
                  <Github aria-hidden="true" className="h-4 w-4" />
                  GitHub
                </a>
                <a className="pill-action inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-white/[0.025] px-5 py-2.5 text-sm font-medium text-foreground hover:border-primary/50 hover:bg-primary/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="https://linkedin.com/in/anoushka-piduru" target="_blank" rel="noopener noreferrer">
                  <Linkedin aria-hidden="true" className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>
            <div className="order-1 mx-auto w-full max-w-[300px] lg:order-2 lg:ml-auto">
              <div className="headshot-frame overflow-hidden rounded-[1.4rem] border bg-[#19191c]">
                <img className="aspect-[4/5] w-full object-cover" src={meImg} alt="Anoushka" fetchPriority="high" />
              </div>
            </div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading" className="section-band">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            <SectionHeading id="about-heading" icon={Sparkles}>About Me</SectionHeading>
            <div className="about-copy-frame mx-auto max-w-3xl space-y-6 text-lg leading-[1.85] text-muted-foreground">
                <p>
                  For most of my life, I thought I would go into medicine. I was particularly interested in diagnosis - how two people could present almost identical symptoms and have entirely different things going on. When I started studying computer science, I realized I enjoyed asking similar questions. I&apos;m often more interested in understanding why something went wrong than in simply getting it to work.
                </p>
                <p>
                  Outside of CS, I love dancing, making music, painting, and playing pickleball. I tend to get a little too invested in whatever I&apos;m working on, which means there&apos;s a good chance I&apos;ll spend hours trying to get a painting right or getting a song up to tempo. I don&apos;t think I&apos;ve ever been particularly good at leaving a question unanswered. Sometimes that&apos;s useful, and sometimes it just means I&apos;m still awake at 2 a.m. reading about something I had no intention of learning that day.
                </p>
            </div>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-heading" className="section-band section-tint">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            <SectionHeading id="experience-heading" icon={Briefcase}>Experience</SectionHeading>
            <ol className="relative ml-2 max-w-5xl border-l border-white/10">
              {experiences.map((experience) => (
                <li className="relative pb-7 pl-7 last:pb-0 md:pl-10" key={experience.company}>
                  <span aria-hidden="true" className="absolute -left-[5px] top-6 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background" />
                  <article className="rounded-xl border border-white/[0.08] bg-[#1b1b1e]/90 px-4 py-4 sm:px-5 sm:py-5">
                    <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                      <div className="flex items-center gap-4">
                        <div className={`flex shrink-0 items-center justify-center overflow-hidden rounded-lg ${experience.company === "JPMorgan Chase & Co." ? "h-14 w-14 bg-transparent p-0" : "h-11 w-11 bg-white p-1.5"}`}>
                          <img alt={`${experience.company} logo`} className="h-full w-full object-contain" src={experience.logo} />
                        </div>
                        <div>
                          <h3 className="font-heading text-xl font-semibold text-foreground">{experience.company}</h3>
                          <p className="mt-0.5 text-sm font-medium text-primary">{experience.position}</p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-1 text-sm text-muted-foreground sm:items-end sm:text-right">
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays aria-hidden="true" className="h-4 w-4 text-primary/80" />
                          {experience.period}
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <MapPin aria-hidden="true" className="h-4 w-4 text-primary/80" />
                          {experience.location}
                        </span>
                      </div>
                    </header>

                    <div className="mt-4">
                      <h4 className="font-heading text-lg font-semibold text-foreground">{experience.projectTitle}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{experience.summary}</p>
                    </div>

                    <dl className="mt-4 flex flex-wrap items-stretch gap-3 sm:gap-x-6 sm:gap-y-3">
                      {experience.metrics.map((metric) => (
                        <div className="flex min-h-[4.5rem] w-[calc(50%-0.375rem)] max-w-36 flex-col justify-center rounded-lg bg-white/[0.055] px-3 py-2 sm:w-36" key={metric.label}>
                          <dt className="font-heading text-2xl font-semibold leading-none text-primary">{metric.value}</dt>
                          <dd className="mt-1.5 text-xs leading-snug text-muted-foreground">{metric.label}</dd>
                        </div>
                      ))}
                    </dl>

                    <ul aria-label={`${experience.company} technologies`} className="mt-3 flex flex-wrap gap-1.5">
                      {experience.technologies.map((technology) => (
                        <li className="rounded-full border border-white/[0.1] bg-transparent px-2 py-0.5 text-[11px] leading-5 text-muted-foreground" key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-heading" className="section-band">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            <SectionHeading id="projects-heading" icon={Code2}>Things I&apos;ve Been Building</SectionHeading>
            <div className="mb-5 flex items-center justify-between gap-4">
              <p aria-live="polite" className="text-sm text-muted-foreground">
                <span className="tabular-nums text-foreground">{String(selectedProject + 1).padStart(2, "0")}</span>
                <span aria-hidden="true"> / </span>
                {String(projectSnapCount).padStart(2, "0")}
              </p>
              <div aria-label="Project carousel controls" className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Show previous projects"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 bg-white/[0.025] text-foreground transition-colors hover:border-primary/60 hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  onClick={() => emblaApi?.scrollPrev()}
                >
                  <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Show next projects"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 bg-white/[0.025] text-foreground transition-colors hover:border-primary/60 hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  onClick={() => emblaApi?.scrollNext()}
                >
                  <ChevronRight aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div aria-label="Project carousel" aria-roledescription="carousel" className="project-carousel min-w-0">
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="project-carousel-track flex touch-pan-y">
                  {projects.map((project, index) => (
                      <article
                      aria-label={`${index + 1} of ${projects.length}`}
                      aria-roledescription="slide"
                        className="project-slide project-item group min-w-0 rounded-xl border border-white/10 bg-[#1b1b1e]/85 p-4"
                      key={project.title}
                      role="group"
                    >
                      <div className="overflow-hidden rounded-lg border border-white/10 bg-[#19191c]">
                        <img className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" src={project.image} alt={`${project.title} project preview`} loading="lazy" />
                      </div>
                      <div className="flex items-start justify-between gap-4 pt-5">
                        <h3 className="min-w-0 font-heading text-xl font-semibold leading-snug text-foreground">{project.title}</h3>
                        <div className="flex shrink-0 items-center gap-3">
                          {isRealLink(project.github) && (
                            <a aria-label={`${project.title} source code`} className="text-muted-foreground transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github aria-hidden="true" className="h-4 w-4" />
                            </a>
                          )}
                          {isRealLink(project.demo) && (
                            <a aria-label={`${project.title} live demo`} className="text-muted-foreground transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" href={project.demo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink aria-hidden="true" className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="project-description mt-3 min-h-[3.5rem] text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                      <ul aria-label={`${project.title} technologies`} className="project-tags mt-4 flex flex-wrap gap-x-3 gap-y-2">
                        {project.tags.map((tag) => (
                          <li className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 text-xs text-[#dedbe0]" key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
              <div aria-label="Choose project slide" className="mt-6 flex justify-center gap-2">
                {Array.from({ length: projectSnapCount }, (_, index) => (
                  <button
                    aria-label={`Go to project slide ${index + 1}`}
                    aria-current={selectedProject === index ? "true" : undefined}
                    className={`h-2 rounded-full transition-all ${selectedProject === index ? "w-6 bg-primary" : "w-2 bg-white/25 hover:bg-white/50"}`}
                    key={index}
                    onClick={() => emblaApi?.scrollTo(index)}
                    type="button"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="education" aria-labelledby="education-heading" className="section-band section-tint">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
            <SectionHeading id="education-heading" icon={GraduationCap}>Education</SectionHeading>
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#222225] via-[#1b1b1e] to-[#202023] p-6 shadow-[0_16px_42px_rgba(7,3,12,0.2)] md:p-8">
              <p className="text-sm font-medium uppercase tracking-wide text-primary">North Carolina State University • Raleigh, NC</p>
              <h3 className="mt-4 font-heading text-2xl font-semibold text-foreground md:text-3xl">B.S. in Computer Science</h3>
              <p className="mt-1 text-base text-muted-foreground">Aug 2023 - May 2027</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-[#e2dfe4]">GPA 3.9 / 4.0</span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-[#e2dfe4]">Dean&apos;s List 2023 - 2026</span>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-heading" className="section-band">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            <SectionHeading id="skills-heading" icon={Code2}>Skills & Certifications</SectionHeading>
            <div className="grid gap-7 md:grid-cols-2 md:gap-x-12 md:gap-y-8">
              {skillGroups.map((group) => (
                <div className="border-t border-white/10 pt-4" key={group.label}>
                  <h3 className="mb-3 text-sm font-medium text-muted-foreground">{group.label}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li className="rounded-sm bg-white/[0.06] px-2.5 py-1.5 text-sm text-foreground/90" key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-3 border-t border-primary/30 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Star aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <h3 className="font-medium text-foreground">Microsoft Certified: Azure Fundamentals</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Issued January 2026 · Microsoft</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="leadership" aria-labelledby="leadership-heading" className="section-band section-tint">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            <SectionHeading id="leadership-heading" icon={GraduationCap}>Leadership & Involvement</SectionHeading>
            <div className="grid gap-4 sm:grid-cols-2">
              {extracurriculars.map((activity) => (
                <article className="leadership-item rounded-md border border-white/[0.08] bg-white/[0.025] p-5 md:p-6" key={activity.title}>
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-foreground">{activity.title}</h3>
                      <p className="mt-1 text-sm text-primary">{activity.organization}</p>
                    </div>
                  </div>
                  <p className="mb-4 text-xs text-muted-foreground">{activity.period}</p>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                    {activity.description.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="beyond" aria-labelledby="beyond-heading" className="section-band">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            <SectionHeading id="beyond-heading" icon={Heart}>Beyond CS</SectionHeading>
            <div className="grid gap-3 md:grid-cols-12">
              {interests.map((interest, index) => {
                const InterestIcon = interest.icon;
                const layout = [
                  "md:col-span-7 bg-[#222225]",
                  "md:col-span-5 bg-[#1d1d20]",
                  "md:col-span-5 bg-[#202023]",
                  "md:col-span-3 bg-[#222225]",
                  "md:col-span-4 bg-[#1d1d20]",
                ][index];

                return (
                  <article className={`interest-tile group flex min-h-36 flex-col rounded-xl border border-white/[0.1] p-5 transition-transform duration-300 hover:-translate-y-1 md:min-h-40 md:p-6 ${layout}`} key={interest.name}>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-heading text-xl font-semibold text-foreground">{interest.name}</h3>
                      <InterestIcon aria-hidden="true" className="h-6 w-6 shrink-0 text-primary transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" strokeWidth={1.6} />
                    </div>
                    <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">{interest.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="ambient-contact">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            <div className="max-w-3xl">
              <SectionHeading id="contact-heading" icon={Sparkles}>Let&apos;s Connect!</SectionHeading>
              <p className="text-lg leading-relaxed text-muted-foreground">
                I&apos;m always open to new opportunities, collaborations, or just a friendly chat. Feel free to reach out!
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a className="pill-action inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-[#241018] shadow-[0_6px_22px_rgba(244,114,182,0.17)] hover:bg-[#fb91c4] hover:shadow-[0_8px_28px_rgba(244,114,182,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="mailto:anoushka.piduru@gmail.com">
                  <Mail aria-hidden="true" className="h-4 w-4" />
                  anoushka.piduru@gmail.com
                </a>
                <a aria-label="GitHub profile: anoushka-p16" className="pill-action inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-white/[0.025] px-5 py-2.5 text-sm text-foreground hover:border-primary/50 hover:bg-primary/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="https://github.com/anoushka-p16" target="_blank" rel="noopener noreferrer">
                  <Github aria-hidden="true" className="h-4 w-4" />
                  anoushka-p16
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
                <a aria-label="LinkedIn profile: Anoushka Piduru" className="pill-action inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-white/[0.025] px-5 py-2.5 text-sm text-foreground hover:border-primary/50 hover:bg-primary/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="https://linkedin.com/in/anoushka-piduru" target="_blank" rel="noopener noreferrer">
                  <Linkedin aria-hidden="true" className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-5 py-6 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Made by Anoushka · © {new Date().getFullYear()}</p>
          <a className="inline-flex items-center gap-1 self-start transition-colors hover:text-primary sm:self-auto" href="#top">
            Back to top <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 -rotate-45" />
          </a>
        </div>
      </footer>
    </div>
  );
}
