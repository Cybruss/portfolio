"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ProjectProps {
  title: string;
  description: string;
  techStack: string[];
  demoComponent?: ReactNode;
}

export default function InteractiveProject({ title, description, techStack, demoComponent }: ProjectProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center my-24 px-8 md:px-24 max-w-6xl mx-auto"
    >
      <div className="flex flex-col space-y-4">
        <h3 className="text-2xl font-bold text-lightest-slate">{title}</h3>
        <div className="bg-light-navy p-6 rounded-md shadow-lg text-slate relative z-10">
          <p>{description}</p>
        </div>
        <ul className="flex flex-wrap gap-4 font-mono text-sm text-green pt-2">
          {techStack.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
      </div>

      <div className="bg-light-navy rounded-md flex justify-center items-center p-4 min-h-[350px] shadow-lg border border-slate/20 relative z-0">
        {demoComponent ? (
          demoComponent 
        ) : (
          <p className="text-slate/50 font-mono text-sm">Live Widget Loading...</p>
        )}
      </div>
    </motion.div>
  );
}