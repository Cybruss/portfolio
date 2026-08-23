// config.ts
export const portfolioConfig = {
  name: "Abdur Rehman Zubair.",
  title: "I build intelligent digital systems.",
  description: "I am a software engineer specializing in full-stack architecture and integrating machine learning models into production-ready web and mobile interfaces.",
  email: "abdurrehmanzubair36@gmail.com",
  socials: {
    github: "https://github.com/cybruss",
    linkedin: "https://linkedin.com/in/abdur-rehman-zubair",
    twitter: "https://twitter.com/maansdoom",
  },
  navLinks: [
    { name: "About", url: "/#about" },
    { name: "Experience", url: "/#experience" },
    { name: "Work", url: "/#work" },
    { name: "Contact", url: "/#contact" },
    { name: "Lab", url: "/lab" }
  ],
  experience: [
    {
      company: "FlyRank",
      role: "Software Architecture Intern",
      range: "August 2026 - Present",
      duties: [
        "Operating within a remote internship program focused on establishing architectural baselines and local software environment setups.",
        "Managing documentation workflows to streamline development onboarding and system architecture planning."
      ]
    },
    {
      company: "TrueSoft",
      role: "Blockchain Developer Intern",
      range: "November 2025 - February 2026",
      duties: [
        "Completed an on-site engineering internship focused on Web3 technologies and decentralized architecture.",
        "Engineered smart contract deployments and programmed digital asset distribution logic on the Ethereum Sepolia testnet."
      ]
    }
  ],
  featuredProjects: [
    {
      id: "neural-canvas",
      title: "'No-Framework' Neural Canvas",
      description: "A handwritten digit recognition model built entirely from scratch using pure NumPy/CuPy matrix calculus. Trained utilizing GPU acceleration and deployed behind a live REST inference endpoint.",
      techStack: ["Python", "NumPy", "React", "FastAPI"],
      imagePath: "/temp.png",
      alignLeft: true,
      link: "https://github.com/yourusername/neural-canvas"
    },
    {
      id: "sign-bridge",
      title: "Sign Bridge Translation",
      description: "A real-time sign language translation mobile application. Uses on-device native hand landmark tracking and gesture classification to convert physical signs into digital text instantly.",
      techStack: ["Flutter", "MediaPipe", "TensorFlow Lite"],
      imagePath: "/temp.png",
      alignLeft: false,
      link: "https://github.com/yourusername/sign-bridge"
    },
    {
      id: "ahsan-traders",
      title: "Ahsan Traders Distribution SaaS",
      description: "A multi-tenant SaaS Distribution Management System featuring dynamic customer ledgers and wholesale inventory tracking. Engineered with a scalable backend database schema and deployed via a pnpm monorepo.",
      techStack: ["React", "FastAPI", "Vercel", "pnpm"],
      imagePath: "/temp.png",
      alignLeft: true,
      link: "https://github.com/yourusername/ahsan-traders"
    }
  ],
  otherProjects: [
    {
      title: "CoHab Mobile App",
      description: "A digital home manager allowing shared household members to synchronize expenses, daily tasks, and custom dashboards.",
      techStack: ["Flutter", "Supabase", "PostgreSQL"],
      github: "https://github.com/yourusername/cohab",
      external: ""
    },
    {
      title: "Esports Tournament Platform",
      description: "A live-streaming application for mobile gaming incorporating a virtual coin ledger, WebSockets, and a Python-based OCR pipeline.",
      techStack: ["Next.js", "Python OCR", "WebSockets"],
      github: "https://github.com/yourusername/esports",
      external: ""
    },
    {
      title: "Physics Sandbox",
      description: "A Parallel and Distributed Computing web canvas visualizing performance execution differences between processing loops.",
      techStack: ["React", "Vercel"],
      github: "https://github.com/yourusername/physics",
      external: "https://physics-sandbox.vercel.app"
    }
  ]
};