"use client";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { ReactNode } from "react";

interface FeaturedProjectProps {
  title: string;
  description: string;
  techStack: string[];
  imagePath?: string;
  liveWidget?: ReactNode; // Allows embedding your AI models directly over the image slot
  alignLeft?: boolean;
}

export default function FeaturedProject({ title, description, techStack, imagePath, liveWidget, alignLeft = true }: FeaturedProjectProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="relative grid grid-cols-12 gap-4 items-center my-24 lg:my-32"
    >
      {/* Content Container */}
      <div className={`col-span-12 lg:col-span-7 flex flex-col justify-center relative z-20 ${alignLeft ? 'lg:col-start-1 lg:text-left' : 'lg:col-start-6 lg:text-right items-end'}`}>
        <p className="font-mono text-green text-sm mb-2">Featured Project</p>
        <h3 className="text-2xl md:text-3xl font-bold text-lightest-slate mb-6">{title}</h3>
        
        <div className="bg-light-navy p-6 md:p-8 rounded-md shadow-2xl text-slate text-base md:text-lg w-full">
          <p>{description}</p>
        </div>
        
        <ul className={`flex flex-wrap gap-4 font-mono text-sm text-slate mt-6 ${alignLeft ? '' : 'justify-end'}`}>
          {techStack.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        
        <div className={`flex gap-4 mt-6 text-lightest-slate ${alignLeft ? '' : 'justify-end'}`}>
          <ExternalLink size={22} className="hover:text-green cursor-pointer transition-colors" />
        </div>
      </div>

      {/* Visual / Interactive Container (Image or Live API Model) */}
      <div className={`col-span-12 lg:col-span-7 h-[300px] md:h-[400px] relative z-10 rounded-md overflow-hidden bg-navy border border-light-navy shadow-xl group ${alignLeft ? 'lg:col-start-6 mt-8 lg:mt-0' : 'lg:col-start-1 row-start-1 lg:mt-0'}`}>
        {liveWidget ? (
          <div className="w-full h-full flex items-center justify-center p-4">
            {liveWidget}
          </div>
        ) : (
          <>
            <div className="absolute inset-0 bg-green/20 mix-blend-multiply group-hover:bg-transparent transition-all duration-500 z-10"></div>
            <img 
              src={imagePath || "/api/placeholder/800/600"} 
              alt={title} 
              className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
            />
          </>
        )}
      </div>
    </motion.div>
  );
}