import { AnimatedProjectCard } from "./components/AnimatedProjectCard";
import { AnimatedExperienceCard } from "./components/AnimatedExperienceCard";
import { FloatingShapes } from "./components/FloatingShapes";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import meImg from "./components/images/me.jpeg";
import artAnalyzeImg from "./components/images/artanalyze.png";
import igaImg from "./components/images/iga.png";
import filmImg from "./components/images/filmy.png";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Sparkles, 
  Code2, 
  Briefcase, 
  Heart, 
  GraduationCap,
  Star,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import {
  BookOpen,
  Utensils,
  Globe,
  Dumbbell,
  Camera
} from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

export default function App() {
  const [activeProjectGroup, setActiveProjectGroup] = useState(0);
  const projects = [
    {
      title: "Code for Good - International Girls Academy",
      description: "An engagement platform for the International Girls Academy, enabling 2K+ users to access programs, register for events, and track progress.",
      image: igaImg,
      tags: ["Retrieval-Augmented Generation (RAG)", "Next.js", "TypeScript", "Supabase"],
      github: "#",
      demo: "#"
    },
    {
      title: "ArtAnalyze",
      description: "A computer vision + machine learning platform that estimates an artwork's style, difficulty, materials, and time to recreate.",
      image: artAnalyzeImg,
      tags: ["Python", "Uvicorn", "OpenCV", "PyTorch", "Pillow"],
      github: "#",
      demo: "#"
    },
    {
      title: "PayRisk",
      description: "A fraud-detection model that improves payment-risk flagging accuracy and explains its decisions.",
      image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBsYXB0b3B8ZW58MXx8fHwxNzYxMzIxNjY1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Python", "XGBoost", "SHAP", "SQL", "Pandas", "NumPy", "Scikit-learn"],
      github: "#",
      demo: "#"
    },
    {
      title: "FilmFind",
      description: "A social movie platform, enabling users to explore, review, and curate watchlists while receiving ML-powered film recommendations based on their activity.",
      image: filmImg,
      tags: ["Flask", "RESI API", "React", "SQL"],
      github: "#",
      demo: "#"
    },
    {
      title: "MenteeSync",
      description: "An automated scheduling system, streamlining coordination for 200+ engineering students.",
      image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzYxMzE4MDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Google Calendar API", "SMTP", "Python", "Stripe"],
      github: "#",
      demo: "#"
    }
  ];

  const experiences = [
    {
      title: "JPMorgan Chase & Co.",
      company: "Software Engineering Intern",
      projectName: "Fault Injection & Dependency Agent",
      location: "New York, NY",
      period: "Jun - Aug 2026",
      description: [
        "Architected a scalable chaos-engineering pipeline to simulate AWS Lambda service failures and measure downstream resilience under production-like traffic (10,000+ requests/minute), focused on DNS/EC2 infrastructure management",
        "Automated load generation, fault injection, metric analysis, and reporting, cutting manual validation efforts by 70% and enabling frequent resilience testing",
        "Built a dependency-graph agent to map 100+ AWS resource relationships, predict likely failure paths, and generate high-impact chaos test scenarios, reducing root-cause analysis time by 35x"
      ]
    },
    {
      title: "iNovate Solutions",
      company: "Software Engineering Intern",
      projectName: "RAG Assistant",
      location: "Herndon, VA",
      period: "May - Aug 2025",
      description: [
        "Developed an AI assistant using Retrieval-Augmented Generation (RAG) to deliver context-aware responses across 500+ indexed internal documents",
        "Increased retrieval accuracy by 60% through integrating Azure OpenAI with Cognitive Search",
        "Implemented a scalable backend using FastAPI and CosmosDB to log user queries and feedback",
        "Designed a responsive React dashboard to host the assistant, enhancing user accessibility and engagement"
      ]
    },
    {
      title: "Machine Learning Research NCSU",
      company: "NCSU Research",
      projectName: "Anticancer Drug Prediction",
      location: "Raleigh, NC",
      period: "Oct 2024 - Jan 2026",
      description: [
        "Developed a BLASTP + MCL pipeline to cluster 20,000 protein sequences across 10+ genomic datasets, uncovering patterns in biosynthetic gene clusters (BGCs) for anticancer drug discovery",
        "Automated preprocessing, reducing data prep time by 80% and standardizing features for ML modeling",
        "Conducted exploratory data analysis and visualized cluster distributions to inform downstream model design"
      ]
    }
  ];

  const extracurriculars = [
    {
      title: "Lead Engineer Mentor",
      organization: "ASCEND Engineering Program",
      period: "2024 - Present",
      description: [
        "Led review sessions across 5+ core engineering courses, achieving a 15% improvement in mentees' self-assessed proficiency.",
        "Directed technical workshops and outreach initiatives, connecting 200+ students with career resources, research, and STEM pathways."
      ]
    },
    {
      title: "Pediatric Clinical Shadow",
      organization: "Healthy Kidz Pediatrics",
      period: "2023 - 2025",
      description: [
        "Shadowed pediatric physicians during annual wellness exams, vaccinations, and urgent care visits for patients ages 1-17.",
        "Reviewed symptom charts and studied pediatric conditions to better understand clinical reasoning and diagnosis.",
        "Gained exposure to medical documentation, insurance coding, and billing practices."
      ]
    },
    {
      title: "Fundraising Coordinator",
      organization: "Nrityangan Classical Dance Academy",
      period: "2023-Present",
      description: [
        "Conducted donor outreach and secured contributions through annual charity dance recitals supporting Maiti Nepal and Treehouse Children's Advocacy Center.",
        "Contributed to fundraising efforts exceeding $40,000 to support survivors of human trafficking and child abuse."
      ]
    },
    {
      title: "Art Instructor",
      organization: "Independent Art Instruction",
      period: "2024-2025",
      description: [
        "Taught acrylic painting to students ages 6-16, covering color mixing, blending, brushwork, and shading.",
        "Adapted instruction to different ages and skill levels while encouraging students to develop their own styles."
      ]
    }
  ];

  const interests = [
    { icon: BookOpen, name: "Reading", description: "I'm a big fan of thrillers and plot twists. The Silent Patient is one of my favorites." },
    { icon: Utensils, name: "Food", description: "A vegetarian on a mission to find good food everywhere I go. You can find my latest on Beli @anoushka101 !" },
    { icon: Globe, name: "Travel", description: "My favorite thing is experiencing new cultures through their food, little shops, and everyday life. I've had the chance to explore Japan, Mexico, England, India, and the UAE." },
    { icon: Dumbbell, name: "Fitness", description: "I love staying active, whether its spending time at the gym or playing pickleball on a warm afternoon." },
    { icon: Camera, name: "Memory Keeping", description: "I have a habit of saving photos and little keepsakes from new experiences. I love putting them together in scrapbooks." }
  ];

  const skills = [
    "JavaScript", "TypeScript", "Python", "Java", "C",
    "React", "Next.js", "Node.js",
    "HTML/CSS", "Tailwind CSS", "SQL", "MongoDB",
    "Git", "Docker", "AWS"
  ];

  const visibleProjects = Array.from({ length: 3 }, (_, index) => projects[(activeProjectGroup + index) % projects.length]);

  const goToPreviousProjects = () => {
    setActiveProjectGroup((current) => (current - 1 + projects.length) % projects.length);
  };

  const goToNextProjects = () => {
    setActiveProjectGroup((current) => (current + 1) % projects.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-black to-[#02010a] text-foreground relative overflow-hidden">
      <FloatingShapes />
      
      {/* Navigation */}
      <motion.nav 
        className="sticky top-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border/60"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div 
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Sparkles className="w-5 h-5 text-primary" />
              </motion.div>
              <span className="text-primary font-medium tracking-wide">
                Anoushka
              </span>
            </motion.div>
            <div className="flex gap-6">
              {["About", "Experience", "Education", "Projects", "Skills", "Contact"].map((item, i) => (
                <motion.a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="text-sm md:text-base text-white hover:text-primary transition-colors"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.5 }}
                  whileHover={{ y: -2 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-8 items-center">
            <div className="space-y-6">
              <motion.div 
                className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500/10 backdrop-blur-md rounded-full border border-primary/40"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Star className="w-4 h-4 text-primary fill-primary" />
                </motion.div>
                <span className="text-sm text-primary">SOFTWARE ENGINEER</span>
              </motion.div>
              
              <motion.h1
                className="text-4xl lg:text-6xl text-foreground leading-tight"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.6 }}
                variants={{
                  hidden: { opacity: 0, x: -40 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: {
                      duration: 0.6,
                      ease: "easeOut",
                      staggerChildren: 0.08,
                    },
                  },
                }}
              >
                <motion.span
                  className="mr-4"
                  variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                >
                  Hi! I'm
                </motion.span>

                <motion.span
                  className="font-semibold"
                  variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                  style={{
                    backgroundImage: "linear-gradient(90deg, #f472b6, #f9a8d4, #f472b6)",
                    backgroundSize: "200% 100%",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  Anoushka
                </motion.span>
              </motion.h1>
              
              <motion.p 
                className="text-lg text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                A passionate software engineer with a love for problem-solving and 
                building creative solutions that work end to end.
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <a href="mailto:anoushka.piduru@gmail.com" target="_blank" rel="noopener noreferrer">
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-5">
                      <Mail className="w-4 h-4 mr-2" />
                      Get in Touch
                    </Button>
                  </a>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <a href="https://github.com/anoushka-p16" target="_blank" rel="noopener noreferrer">
                    <Button 
                      variant="outline" 
                      className="rounded-full border border-border/70 bg-transparent hover:border-primary hover:text-primary"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      GitHub
                    </Button>
                  </a>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <a href="https://linkedin.com/in/anoushka-piduru" target="_blank" rel="noopener noreferrer">
                    <Button 
                      variant="outline" 
                      className="rounded-full border border-border/70 bg-transparent hover:border-primary hover:text-primary"
                    >
                      <Linkedin className="w-4 h-4 mr-2" />
                      LinkedIn
                    </Button>
                  </a>
                </motion.div>
              </motion.div>
            </div>
            
            <motion.div 
              className="relative w-full max-w-[330px] mx-auto lg:ml-auto lg:mr-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <motion.div 
                className="relative rounded-3xl overflow-hidden border border-primary/60 shadow-[0_0_45px_rgba(244,114,182,0.25)]"
                whileHover={{ rotate: 2, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img 
                  src={meImg}
                  alt="Anoushka"
                  className="w-full h-auto"
                />
              </motion.div>
              <motion.div 
                className="absolute -top-4 -right-4 w-24 h-24 bg-primary/25 rounded-full blur-2xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div 
                className="absolute -bottom-4 -left-4 w-32 h-32 bg-pink-500/30 rounded-full blur-2xl"
                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#05010f]/80 backdrop-blur-lg border-t border-border/60 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex items-center gap-3 mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
            >
              <Sparkles className="w-6 h-6 text-primary" />
            </motion.div>
            <h2 className="text-foreground text-2xl font-semibold tracking-wide">
              About Me
            </h2>
          </motion.div>
          
          <div className="space-y-12">
            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-8 bg-[#05010f]/90 backdrop-blur-lg border border-border/60 shadow-xl">
                <p className="text-lg text-muted-foreground mb-6">
                  For most of my life, I thought I would go into medicine. I was particularly interested in diagnosis - 
                  how two people could present almost identical symptoms and have entirely different things going on.
                  When I started studying computer science, I realized I enjoyed asking similar questions. I'm often more
                  interested in understanding why something went wrong than in simply getting it to work.
                </p>
                <p className="text-lg text-muted-foreground">
                  Outside of CS, I love dancing, making music, painting, and playing pickleball. I tend to get a little
                  too invested in whatever I'm working on, which means there's a good chance I'll spend hours trying to get 
                  a painting right or getting a song up to tempo. I don't think I've ever been particularly good at leaving
                  a question unanswered. Sometimes that's useful, and sometimes it just means I'm still awake at 2 a.m. reading
                  about something I had no intention of learning that day.
                </p>
              </Card>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-[#05010f]/80 backdrop-blur-lg border-t border-border/60 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex items-center gap-3 mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            <Briefcase className="w-6 h-6 text-primary" />
            <h2 className="text-foreground text-2xl font-semibold tracking-wide">
              Experience
            </h2>
          </motion.div>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <AnimatedExperienceCard key={exp.title} {...exp} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 bg-[#05010f]/80 backdrop-blur-lg border-t border-border/60 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex items-center gap-3 mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            <GraduationCap className="w-6 h-6 text-primary" />
            <h2 className="text-foreground text-2xl font-semibold tracking-wide">
              Education
            </h2>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            <div className="rounded-3xl border border-border/60 bg-[#05010f]/90 p-8 shadow-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3">North Carolina State University • Raleigh, NC</p>
              <h3 className="text-3xl font-semibold text-foreground mb-4">Bachelor of Science in Computer Science</h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Studying Computer Science with a focus on scalable systems, machine learning, and software engineering. I combine technical coursework with real-world internships to build practical and creative solutions.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm text-primary">GPA: 3.9 / 4.0</span>
                <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm text-primary">Dean&apos;s List</span>
                <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm text-primary">Aug 2023 - May 2027</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="projects" className="py-20 bg-[#05010f]/80 backdrop-blur-lg border-t border-border/60 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex items-center gap-3 mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            <Code2 className="w-6 h-6 text-primary" />
            <h2 className="text-foreground text-2xl font-semibold tracking-wide">
              Things I've Been Building
            </h2>
          </motion.div>
          <div className="flex items-center justify-end gap-2 mb-6">
            <button
              type="button"
              onClick={goToPreviousProjects}
              className="rounded-full border border-border/70 bg-background/70 p-2 text-foreground transition hover:border-primary hover:text-primary"
              aria-label="Show previous projects"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goToNextProjects}
              className="rounded-full border border-border/70 bg-background/70 p-2 text-foreground transition hover:border-primary hover:text-primary"
              aria-label="Show next projects"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="flex gap-6 overflow-hidden">
            {visibleProjects.map((project, index) => (
              <div key={project.title} className="w-full md:w-[calc(33.333%-1rem)] flex-shrink-0">
                <AnimatedProjectCard {...project} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex items-center gap-3 mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            <Code2 className="w-6 h-6 text-primary" />
            <h2 className="text-foreground text-2xl font-semibold tracking-wide">
              Skills & Certifications
            </h2>
          </motion.div>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                whileHover={{ scale: 1.1, rotate: 2 }}
              >
                <Badge 
                  variant="secondary" 
                  className="px-4 py-2 bg-pink-500/10 backdrop-blur-md border border-primary/40 hover:bg-primary hover:text-primary-foreground transition-all cursor-default rounded-full text-sm"
                >
                  {skill}
                </Badge>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 border-t border-border/60 pt-6">
            <h3 className="mb-2 text-sm font-medium uppercase tracking-wide text-primary">
              Certification
            </h3>
            <p className="font-semibold text-foreground">Microsoft Certified: Azure Fundamentals</p>
            <p className="mt-1 text-sm text-muted-foreground">Issued January 2026 · Microsoft</p>
          </div>
        </div>
      </section>

      {/* Extracurriculars Section */}
      <section className="py-20 bg-[#05010f]/80 backdrop-blur-lg border-t border-border/60 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex items-center gap-3 mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            <GraduationCap className="w-6 h-6 text-primary" />
            <h2 className="text-foreground text-2xl font-semibold tracking-wide">
              Leadership & Involvement
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {extracurriculars.map((activity, index) => (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
              >
                <Card className="p-6 hover:shadow-[0_0_35px_rgba(244,114,182,0.35)] transition-all duration-300 bg-[#05010f]/90 backdrop-blur-lg border border-border/60 h-full">
                  <h3 className="mb-2 text-foreground font-semibold">{activity.title}</h3>
                  <p className="text-primary mb-2 text-sm font-medium">{activity.organization}</p>
                  <p className="text-xs text-muted-foreground mb-3 uppercase tracking-wide">{activity.period}</p>
                  <ul className="space-y-2 text-sm text-muted-foreground list-disc list-outside pl-5">
                    {activity.description.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section className="py-20 bg-[#05010f]/80 backdrop-blur-lg border-t border-border/60 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex items-center gap-3 mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
            >
              <Heart className="w-6 h-6 text-primary" />
            </motion.div>
            <h2 className="text-foreground text-2xl font-semibold tracking-wide">
              Beyond CS
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {interests.map((interest, index) => {
              const InterestIcon = interest.icon;

              return (
              <motion.div
                key={interest.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
              >
                <Card className="p-6 hover:shadow-[0_0_30px_rgba(244,114,182,0.45)] transition-all duration-300 bg-[#05010f]/90 backdrop-blur-lg border border-border/60 text-center h-full">
                  <motion.div 
                    className="text-4xl mb-3"
                    whileHover={{ scale: 1.3, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <InterestIcon className="w-6 h-6" strokeWidth={1.5} />
                  </motion.div>
                  <h3 className="mb-2 text-foreground font-semibold">{interest.name}</h3>
                  <p className="text-sm text-muted-foreground">{interest.description}</p>
                </Card>
              </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
            animate={{ rotate: [0, 10, -10, 0] }}
            whileHover={{ scale: 1.2 }}
          >
            <Sparkles className="w-8 h-8 text-primary mx-auto mb-6" />
          </motion.div>
          
          <motion.h2 
            className="text-foreground mb-6 text-2xl font-semibold tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Let's Connect!
          </motion.h2>
          
          <motion.p 
            className="text-lg text-muted-foreground mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            I'm always open to new opportunities, collaborations, or just a friendly chat. 
            Feel free to reach out!
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
              <a href="mailto:anoushka.piduru@gmail.com" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6">
                  <Mail className="w-5 h-5 mr-2" />
                  anoushka.piduru@gmail.com
                </Button>
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
              <a href="https://github.com/anoushka-p16" target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full border border-border/70 bg-transparent hover:border-primary hover:text-primary"
                >
                  <Github className="w-5 h-5 mr-2" />
                  anoushka-p16
                </Button>
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
              <a href="https://linkedin.com/in/anoushka-piduru" target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full border border-border/70 bg-transparent hover:border-primary hover:text-primary"
                >
                  <Linkedin className="w-5 h-5 mr-2" />
                  https://www.linkedin.com/in/anoushka-piduru/
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/60 bg-black/70 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-muted-foreground tracking-wide">
          <p>Made by Anoushka · © 2025</p>
        </div>
      </footer>
    </div>
  );
}