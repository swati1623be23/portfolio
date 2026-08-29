export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface Skill {
  id: string;
  name: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  github: string;
  live: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  link: string;
  file?: string;
}

export interface HeroContent {
  badge: string;
  name: string;
  title: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  stats: Array<{ label: string; value: string }>;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  description: string;
  email: string;
  buttonLabel: string;
}

export interface FooterContent {
  copyright: string;
}

export interface NavbarContent {
  brand: string;
  items: Array<{ label: string; href: string }>;
}

export interface SeoContent {
  title: string;
  description: string;
  keywords: string[];
}

export interface PortfolioContent {
  hero: HeroContent;
  about: AboutContent;
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  contact: ContactContent;
  footer: FooterContent;
  navbar: NavbarContent;
  seo: SeoContent;
  socialLinks: SocialLink[];
  profileImage: string;
  resumeFile: string;
}

export const defaultPortfolioContent: PortfolioContent = {
  hero: {
    badge: "Open to Software Engineering Opportunities",
    name: "Subash Shah",
    title: "Full Stack Developer",
    description:
      "I am a Full Stack Developer specializing in the MERN stack, focused on building fast, responsive, and user-friendly web applications. I enjoy turning ideas into impactful digital products with clean code and modern technologies.",
    primaryCta: "View Projects",
    secondaryCta: "Download Resume",
    stats: [
      { label: "LeetCode Problems Solved", value: "200+" },
      { label: "GitHub Repositories", value: "150+" },
      { label: "AI Projects Built", value: "2" },
    ],
  },
  about: {
    eyebrow: "About",
    title: "Passionate Full Stack Developer Building Modern Web Applications",
    description:
      "I am a passionate Full Stack Developer specializing in the MERN stack. I enjoy building responsive, scalable, and user-friendly web applications while continuously learning modern technologies and AI-powered development to solve real-world problems.",
    points: [
      "I’ve spent my time designing and shipping web products that combine a sharp UI foundation with pragmatic engineering.",
      "I develop responsive and high-performance web applications using the MERN stack.",
      "I build full-stack projects with secure authentication, REST APIs, and modern UI/UX practices.",
      "I enjoy exploring AI technologies and continuously improving my skills through hands-on projects and problem solving.",
    ],
  },
  skills: [
    { id: "1", name: "HTML", icon: "react:FaHtml5" },
    { id: "2", name: "CSS", icon: "react:FaCss3Alt" },
    { id: "3", name: "JavaScript", icon: "react:FaJs" },
    { id: "4", name: "TypeScript", icon: "simple:SiTypescript" },
    { id: "5", name: "React", icon: "react:FaReact" },
    { id: "6", name: "Next.js", icon: "simple:SiNextdotjs" },
    { id: "7", name: "Node.js", icon: "react:FaNodeJs" },
    { id: "8", name: "Express", icon: "simple:SiExpress" },
    { id: "9", name: "MongoDB", icon: "simple:SiMongodb" },
    { id: "10", name: "Docker", icon: "react:FaDocker" },
    { id: "11", name: "Git", icon: "react:FaGitAlt" },
    { id: "12", name: "GitHub", icon: "react:FaGithub" },
    { id: "13", name: "REST APIs", icon: "lucide:Workflow" },
    { id: "14", name: "Generative AI", icon: "lucide:BrainCircuit" },
    { id: "15", name: "Java", icon: "lucide:Code2" },
    { id: "16", name: "Python", icon: "lucide:Terminal" },
    { id: "17", name: "Linux", icon: "lucide:ServerCog" },
    { id: "18", name: "Postman", icon: "lucide:Rocket" },
    { id: "19", name: "Fast API", icon: "lucide:Sparkles" },
  ],
  projects: [
    {
      id: "1",
      title: "SnapNote 📝",
      description: "SnapNote is a feature-rich, modern note-taking application designed for speed, simplicity, and productivity. It delivers a seamless writing experience with a beautiful interface, secure authentication, and intelligent search capabilities.",
      stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
      image: "/project-1.svg",
      github: "https://github.com/SubashShah05",
      live: "#https://snap-note-yk7l.vercel.app/",
    },
    {
      id: "2",
      title: "AI Ebook Studio 📚✨",
      description: "AI Ebook Studio is a full-stack web application built using the MERN stack. It leverages the power of Google Gemini AI to help users automatically architect, structure, write, and export complete multi-chapter digital books from a single topic prompt.",
      stack: ["React", "Node.js", "MongoDB", "Tailwind CSS", "Axios", "Express.js"],
      image: "/project-2.svg",
      github: "https://github.com/SubashShah05",
      live: "#",
    },
    {
      id: "3",
      title: "Real-Time Chat Application 💬",
      description: "A modern full-stack MERN Chat Application built with MongoDB, Express.js, React.js, Node.js, Socket.io, and Cloudinary. The application provides a seamless real-time messaging experience with secure authentication, online presence, typing indicators, image sharing, and message delivery tracking.",
      stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io", "JWT Authentication", "Cloudinary"],
      image: "/project-3.svg",
      github: "https://github.com/SubashShah05",
      live: "#",
    },
  ],
  certifications: [
    {
      id: "1",
      name: "Red Hat Linux",
      issuer: "Infosys",
      date: "March 2024",
      link: "#",
    },
    {
      id: "2",
      name: "Basics of Python",
      issuer: "Infosys",
      date: "July 2024",
      link: "#",
    },
    {
      id: "3",
      name: "Programming Fundamentals using Python part - 2",
      issuer: "Infosys",
      date: "July 2024",
      link: "#",
    },
    {
      id: "4",
      name: "Database Management System",
      issuer: "Infosys",
      date: "Sep 2024",
      link: "#",
    },
    {
      id: "5",
      name: "Mobile App Development using Flutter",
      issuer: "Infosys",
      date: "Oct 2024",
      link: "#",
    },
    {
      id: "6",
      name: "Design Thinking",
      issuer: "Infosys",
      date: "Feb 2025",
      link: "#",
    },
    {
      id: "7",
      name: "Software Engineering Fundamentals",
      issuer: "Infosys",
      date: "April 2025",
      link: "#",
    },
    {
      id: "8",
      name: "Network Fundamentals",
      issuer: "Infosys",
      date: "Sep 2024",
      link: "#",
    },
    {
      id: "9",
      name: "HTML5",
      issuer: "Infosys",
      date: "Oct 2025",
      link: "#",
    },
    {
      id: "10",
      name: "C Programming",
      issuer: "Infosys",
      date: "Oct 2023",
      link: "#",
    },
  ],
  contact: {
    eyebrow: "Contact",
    title: "Let’s build something ambitious together.",
    description:
      "If you want a refined product experience, a smart AI-powered interface, or a high-quality frontend implementation, I’d love to connect.",
    email: "suwashshah5@gmail.com",
    buttonLabel: "Reach Out",
  },
  footer: {
    copyright: "© 2026 Subash Shah. Crafted with care and a little bit of AI magic.",
  },
  navbar: {
    brand: "Subash Shah",
    items: [
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Certifications", href: "#certifications" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
  },
  seo: {
    title: "Subash Shah | Developer Portfolio",
    description: "Premium AI-inspired developer portfolio built with Next.js, Tailwind CSS, and Framer Motion.",
    keywords: ["developer", "portfolio", "nextjs", "ai"],
  },
  socialLinks: [
    { id: "1", label: "GitHub", url: "https://github.com/SubashShah05" },
    { id: "2", label: "LinkedIn", url: "https://www.linkedin.com/in/subash-shah-dev/" },
    { id: "3", label: "Email", url: "mailto:suwashshah5@gmail.com" },
  ],
  profileImage: "/profile.svg",
  resumeFile: "/resume.txt",
};

export function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
