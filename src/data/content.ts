import { Github, Link2Icon } from 'lucide-react'
import profileImage from "../assets/profile.png"
export const content = {
  site: {
    name: "Satyam Pandey",
    title: "Full-Stack Generative AI Developer",
  },

  navbar: {
    logo: "Satyam Pandey",
    links: [
      { label: "Home", href: "#home" },
      // { label: "About", href: "#about" },
      { label: "AI Services", href: "#services" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      // { label: "Process", href: "#process" },
      // { label: "Blog", href: "#blog" },
      // { label: "Contact", href: "#contact" },
    ],
    cta: "Contact Me",
  },

  hero: {
    headline: "Hi, I'm Satyam Pandey",
    subheadline: "Full-Stack Generative AI Developer - Building Intelligent Web & SaaS Applications",
    description: "I help startups and businesses build AI-powered products using LLMs, RAG systems, and scalable full-stack architectures.",
    primaryCta: "Projects",
    secondaryCta: "Resume",
    image: profileImage
  },

  about: {
    title: "About Me",
    description: "I'm a Full-Stack Generative AI Developer specializing in building AI-powered web applications, chatbots, and SaaS platforms.",
    details: [
      "I combine strong full-stack engineering with modern GenAI techniques like LLMs, RAG pipelines, vector databases, and AI APIs.",
      "Whether it's an MVP, internal AI tool, or production-scale SaaS, I focus on performance, scalability, and real business value.",
    ],
    whatIHelpWith: [
      "Turning ideas into AI-powered products",
      "Improving workflows with AI automation",
      "Building scalable backend systems",
    ],
  },

  services: {
    title: "GenAI Services",
    items: [
      {
        title: "RAG Systems",
        description: "AI systems that chat with PDFs, databases, and internal documents.",
      },
      // {
      //   title: "AI Chatbots & Assistants",
      //   description: "Customer support bots, internal tools, and knowledge assistants.",
      // },
      {
        title: "AI SaaS Development",
        description: "End-to-end AI products with auth, billing, dashboards, and APIs.",
      },
      {
        title: "Custom LLM Integrations",
        description: "OpenAI, Gemini, Claude, open-source LLMs.",
      },
      {
        title: "Backend & API Development",
        description: "Secure, scalable APIs to support AI workloads.",
      },
    ],
  },

  skills: {
    title: "Skills & Tech Stack",
    categories: [
      {
        name: "Frontend",
        items: ["React.js", "Next.js", "Tailwind CSS", "shadcn/ui", "TypeScript"],
      },
      {
        name: "Backend",
        items: ["Node.js", "Express.js", "REST & GraphQL APIs", "Prisma", "PostgreSQL", "MongoDB"],
      },
      {
        name: "GenAI / LLMs",
        items: ["OpenAI API", "Google Gemini", "LangChain", "LangGraph", "Prompt Engineering"],
      },
      // {
      //   name: "Vector Databases",
      //   items: ["Pinecone", "Chroma", "FAISS"],
      // },
      {
        name: "DevOps & Cloud",
        items: ["Docker", "CI/CD", "Vercel", "DigitalOcean", "AWS"],
      },
    ],
  },

  projects: {
    title: "Projects & Case Studies",
    items: [
       {
        title: "Blog Platform - Techify",
        problem: "Content creators needed an easy way to publish and manage blogs.",
        solution: "Designed full-stack blog webapp with authentication.",
        tech: ["React.js", "Mongodb", "Docker", "Node.js"],
        Links: [{ icon: Github, label: "GitHub", url: "https://github.com/codingwalebhaiya/fullstack-blog-webapp" }, { icon: Link2Icon, label: "Website", url: "https://blog-client-gpiv.onrender.com" }],
      },
       {
        title: "Real Estate Listing Platform - BharatEstate",
        problem: "Real estate agents needed a platform to list properties.",
        solution: "Built a full-stack real estate listing platform with search and filtering.",
        tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
        Links: [{icon: Github , label: "GitHub", url: "https://github.com/codingwalebhaiya/fullstack-blog-webapp",}, {icon: Link2Icon, label: "Website", url: "https://mern-estate-22ir.onrender.com"}]
      },
      {
        title: "AI Chat with Documents (RAG) - Chatify",
        problem: "Users needed instant answers from large PDFs.",
        solution: "Built a RAG pipeline using embeddings + vector DB + LLM.",
        tech: ["React", "Node.js", "LangChain", "Vector DB", "Google Gemini"],
        Links: [{ icon: Github, label: "GitHub", url: "https://github.com/codingwalebhaiya/chat-with-pdf-rag-webapp" }, { icon: Link2Icon, label: "Website", url: "https://github.com/codingwalebhaiya/chat-with-pdf-rag-webapp"}],
      },
      // {
      //   title: "Multi-Tenant AI SaaS Platform",
      //   problem: "Startup needed scalable AI SaaS with user roles.",
      //   solution: "Designed full-stack SaaS with authentication & AI features.",
      //   tech: ["Next.js", "PostgreSQL", "Docker", "LLM APIs"],
      // },
      // {
      //   title: "Internal AI Knowledge Assistant",
      //   problem: "Company knowledge scattered across docs.",
      //   solution: "Built internal AI assistant using private data.",
      //   tech: ["RAG", "Node.js", "Vector DB"],
      // },
      
    ],
  },

  process: {
    title: "Freelance Process",
    steps: [
      { name: "Discovery", description: "Understand goals & data" },
      { name: "Design", description: "Architecture & UX planning" },
      { name: "Build", description: "Rapid development & iteration" },
      { name: "Deploy", description: "Secure, scalable deployment" },
      { name: "Support", description: "Maintenance & improvements" },
    ],
  },

  blog: {
    title: "Latest Insights",
    posts: [
      { title: "How RAG Systems Work in Production" },
      { title: "Building AI SaaS from MVP to Scale" },
      { title: "Choosing the Right LLM for Your Product" },
      { title: "Common GenAI Mistakes in Startups" },
    ],
  },

  contact: {
    title: "Ready to build your AI-powered product?",
    email: "moneymind144@gmail.com",
    // cta: "Book Free Consultation",
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} Satyam Pandey. All rights reserved.`,
  },
};