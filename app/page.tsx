import Hero from "@/components/Hero";
import WorkTabs from "@/components/WorkTabs";
import FeaturedProject from "@/components/FeaturedProject";
import { ExternalLink, Folder } from "lucide-react";
import Image from "next/image";

// Custom Github SVG to avoid lucide-react brand errors
const GithubIcon = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Home() {
  return (
    <main className="min-h-screen bg-navy px-8 md:px-24 max-w-7xl mx-auto pb-24">
      
      {/* HERO SECTION */}
      <Hero />

      {/* 01. ABOUT & EDUCATION SECTION */}
      <section id="about" className="py-24 max-w-5xl mx-auto pt-32">
        <h2 className="text-2xl md:text-3xl font-bold text-lightest-slate flex items-center mb-12 w-full whitespace-nowrap">
          <span className="text-green font-mono text-xl md:text-2xl mr-3">01.</span> 
          About Me
          <div className="h-[1px] bg-light-navy w-full ml-6"></div>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          <div className="md:col-span-3 text-slate text-lg space-y-4">
            <p>
              I am currently completing my Bachelor of Science in Computer Science at COMSATS University Islamabad, Lahore Campus. I specialize in full-stack architecture, cross-platform mobile development, and integrating artificial intelligence directly into production environments.
            </p>
            <p>
              My primary development ecosystem revolves around Linux Ubuntu, Docker, and pnpm monorepos. I actively practice algorithmic problem-solving in Java to ensure my code is fundamentally optimized before scaling.
            </p>
            <p>Here are a few technologies I have been working with recently:</p>
            <ul className="grid grid-cols-2 gap-2 font-mono text-sm text-green mt-4">
              <li>▹ React & Next.js</li>
              <li>▹ Flutter & Dart</li>
              <li>▹ Node.js & Express</li>
              <li>▹ Python (FastAPI)</li>
              <li>▹ NLP & RAG Models</li>
              <li>▹ PostgreSQL</li>
            </ul>
          </div>
          
          {/* Animated Profile Picture Container */}
          <div className="md:col-span-2 relative group w-3/4 md:w-full mx-auto max-w-[300px]">
            <div className="absolute inset-0 border-2 border-green rounded translate-x-4 translate-y-4 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300 z-0"></div>
            <div className="relative z-10 rounded overflow-hidden bg-green">
              <div className="absolute inset-0 bg-navy/20 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-300 z-20"></div>
              {/* Ensure profile.png is placed in the public/ folder */}
              <img 
                src="/profile.png" 
                alt="Abdur Rehman Zubair" 
                className="w-full h-auto aspect-square object-cover filter grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02. EXPERIENCE SECTION */}
      <section id="experience" className="py-24 max-w-3xl mx-auto pt-32">
        <h2 className="text-2xl md:text-3xl font-bold text-lightest-slate flex items-center mb-12 whitespace-nowrap">
          <span className="text-green font-mono text-xl md:text-2xl mr-3">02.</span> 
          Where I've Worked
          <div className="h-[1px] bg-light-navy w-full ml-6"></div>
        </h2>
        <WorkTabs />
      </section>

      {/* 03. FEATURED INTERACTIVE PROJECTS */}
      <section id="work" className="py-24 pt-32">
        <h2 className="text-2xl md:text-3xl font-bold text-lightest-slate flex items-center mb-12 whitespace-nowrap">
          <span className="text-green font-mono text-xl md:text-2xl mr-3">03.</span> 
          Some Things I've Built
          <div className="h-[1px] bg-light-navy w-full ml-6"></div>
        </h2>

        <FeaturedProject 
          title="Sign Bridge Translation"
          description="A real-time sign language translation mobile application. Uses on-device native hand landmark tracking and gesture classification to convert physical signs into digital text instantly."
          techStack={["Flutter", "MediaPipe", "TensorFlow Lite"]}
          imagePath="/temp.png"
          alignLeft={true}
        />

        <FeaturedProject 
          title="Ahsan Traders Distribution SaaS"
          description="A multi-tenant SaaS Distribution Management System featuring dynamic customer ledgers and wholesale inventory tracking. Engineered with a scalable backend database schema and deployed via a pnpm monorepo."
          techStack={["React", "FastAPI", "Vercel", "pnpm"]}
          imagePath="/temp.png"
          alignLeft={false}
        />

        <FeaturedProject 
          title="'No-Framework' Neural Canvas"
          description="A handwritten digit recognition model built entirely from scratch using pure NumPy/CuPy matrix calculus. Trained utilizing GPU acceleration and deployed behind a live REST inference endpoint."
          techStack={["Python", "NumPy", "React", "FastAPI"]}
          imagePath="/temp.png"
          alignLeft={true}
        />
      </section>

      {/* 04. OTHER NOTABLE PROJECTS (THE GRID) */}
      <section className="py-24 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-lightest-slate mb-4">Other Notable Work</h2>
          <p className="text-green font-mono text-sm">view my full archive</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* Card 1 */}
          <div className="bg-light-navy py-8 px-6 rounded-md shadow-lg flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300">
            <div>
              <div className="flex justify-between items-center mb-8 text-green">
                <Folder size={40} className="stroke-1" />
                <div className="flex gap-4 text-slate">
                  <GithubIcon className="hover:text-green cursor-pointer transition-colors" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-lightest-slate mb-3 group-hover:text-green transition-colors">CoHab Mobile App</h3>
              <p className="text-slate text-sm mb-4 leading-relaxed">A digital home manager allowing shared household members to synchronize expenses, daily tasks, and custom dashboards.</p>
            </div>
            <ul className="flex flex-wrap gap-3 font-mono text-xs text-slate mt-4">
              <li>Flutter</li>
              <li>Supabase</li>
              <li>PostgreSQL</li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-light-navy py-8 px-6 rounded-md shadow-lg flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300">
            <div>
              <div className="flex justify-between items-center mb-8 text-green">
                <Folder size={40} className="stroke-1" />
                <div className="flex gap-4 text-slate">
                  <GithubIcon className="hover:text-green cursor-pointer transition-colors" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-lightest-slate mb-3 group-hover:text-green transition-colors">Esports Tournament Platform</h3>
              <p className="text-slate text-sm mb-4 leading-relaxed">A live-streaming application for mobile gaming incorporating a virtual coin ledger, WebSockets, and a Python-based OCR pipeline.</p>
            </div>
            <ul className="flex flex-wrap gap-3 font-mono text-xs text-slate mt-4">
              <li>Next.js</li>
              <li>Python OCR</li>
              <li>WebSockets</li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="bg-light-navy py-8 px-6 rounded-md shadow-lg flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300">
            <div>
              <div className="flex justify-between items-center mb-8 text-green">
                <Folder size={40} className="stroke-1" />
                <div className="flex gap-4 text-slate">
                  <ExternalLink size={20} className="hover:text-green cursor-pointer transition-colors" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-lightest-slate mb-3 group-hover:text-green transition-colors">Physics Sandbox</h3>
              <p className="text-slate text-sm mb-4 leading-relaxed">A Parallel and Distributed Computing web canvas visualizing performance execution differences between processing loops.</p>
            </div>
            <ul className="flex flex-wrap gap-3 font-mono text-xs text-slate mt-4">
              <li>React</li>
              <li>Vercel</li>
            </ul>
          </div>

        </div>
      </section>
    </main>
  );
}