"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="flex flex-col justify-center min-h-screen px-8 md:px-24 max-w-5xl mx-auto">
      <motion.p 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
        className="text-green font-mono mb-4"
      >
        Hi, my name is
      </motion.p>
      
      <motion.h1 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
        className="text-5xl md:text-7xl font-bold text-lightest-slate mb-4"
      >
        Abdur Rehman Zubair.
      </motion.h1>
      
      <motion.h2 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
        className="text-4xl md:text-6xl font-bold text-slate mb-6"
      >
        I build intelligent digital systems.
      </motion.h2>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
        className="max-w-xl text-lg text-slate"
      >
        I am a software engineer specializing in full-stack architecture and integrating machine learning models into production-ready web and mobile interfaces.
      </motion.p>
    </section>
  );
}