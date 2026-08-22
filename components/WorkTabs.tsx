"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioConfig } from "@/config";

export default function WorkTabs() {
  const [activeTabId, setActiveTabId] = useState(0);

  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-8 mt-12 min-h-[300px]">
      {/* Tab List */}
      <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible border-b md:border-b-0 md:border-l border-light-navy min-w-[200px]">
        {portfolioConfig.experience.map((job, index) => (
          <button
            key={index}
            onClick={() => setActiveTabId(index)}
            className={`px-4 py-3 text-left font-mono text-sm whitespace-nowrap transition-all duration-200 border-b-2 md:border-b-0 md:border-l-2 -ml-[2px] ${
              activeTabId === index
                ? "text-green border-green bg-green/5"
                : "text-slate border-transparent hover:text-lightest-slate hover:bg-light-navy/50"
            }`}
          >
            {job.company}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-grow py-2 px-4 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTabId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-xl font-bold text-lightest-slate">
              {portfolioConfig.experience[activeTabId].role}{" "}
              <span className="text-green">@ {portfolioConfig.experience[activeTabId].company}</span>
            </h3>
            <p className="font-mono text-sm text-slate mt-1 mb-6">
              {portfolioConfig.experience[activeTabId].range}
            </p>
            <ul className="space-y-4">
              {portfolioConfig.experience[activeTabId].duties.map((duty, i) => (
                <li key={i} className="flex items-start text-slate">
                  <span className="text-green mr-3 text-xl leading-none">▹</span>
                  <span className="leading-relaxed">{duty}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}