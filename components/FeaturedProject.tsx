"use client";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { ReactNode } from "react";

interface FeaturedProjectProps {
  title: string;
  description: string;
  techStack: string[];
  imagePath?: string;
  liveWidget?: ReactNode;
  alignLeft?: boolean;
  link?: string;
}

// THE FIX: Added 'link' to the destructured props right here!
export default function FeaturedProject({ title, description, techStack, imagePath, liveWidget, alignLeft = true, link }: FeaturedProjectProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="relative grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-24 lg:my-32"
    >
      {/* 1. TEXT CONTENT CONTAINER */}
      <div 
        className={`flex flex-col justify-center relative z-20 
        col-span-1 md:col-span-7 md:row-start-1 
        ${alignLeft ? 'md:col-start-1 text-left' : 'md:col-start-6 text-right items-end'}`}
      >
        <p className="font-mono text-green text-sm mb-2">Featured Project</p>
        <h3 className="text-2xl md:text-3xl font-bold text-lightest-slate mb-6 hover:text-green transition-colors cursor-pointer">{title}</h3>
        
        <div className="bg-light-navy p-6 md:p-8 rounded-md shadow-2xl text-slate text-base md:text-lg w-full ring-1 ring-slate/10">
          <p>{description}</p>
        </div>
        
        <ul className={`flex flex-wrap gap-4 font-mono text-sm text-slate mt-6 ${alignLeft ? 'justify-start' : 'justify-end'}`}>
          {techStack.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        
        <div className={`flex gap-4 mt-6 text-lightest-slate ${alignLeft ? 'justify-start' : 'justify-end'}`}>
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={22} className="hover:text-green cursor-pointer transition-colors" />
            </a>
          )}
        </div>
      </div>

      {/* 2. VISUAL / WIDGET CONTAINER */}
      <div 
        className={`h-[350px] md:h-[450px] relative z-10 rounded-md overflow-hidden bg-navy border border-light-navy shadow-xl group 
        col-span-1 md:col-span-7 md:row-start-1 
        ${alignLeft ? 'md:col-start-6 mt-8 md:mt-0' : 'md:col-start-1 mt-8 md:mt-0'}`}
      >
        {liveWidget ? (
          <div className="w-full h-full flex items-center justify-center bg-navy/80 p-2 md:p-4">
            {liveWidget}
          </div>
        ) : (
          <>
            <div className="absolute inset-0 bg-green/20 mix-blend-multiply group-hover:bg-transparent transition-all duration-500 z-10"></div>
            <img 
              src={imagePath || "/temp.png"} 
              alt={title} 
              className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
            />
          </>
        )}
      </div>
    </motion.div>
  );
}