import { ExternalLink } from "lucide-react";
// You will import your interactive components here later!
// import EmotionDetector from "@/components/lab/EmotionDetector";

export default function Lab() {
  return (
    <main className="min-h-screen bg-navy px-8 md:px-24 max-w-7xl mx-auto pt-32 pb-24">
      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-lightest-slate mb-6">
          The Architecture Lab
        </h1>
        <p className="text-lg text-slate max-w-2xl leading-relaxed">
          A dedicated sandbox for my live machine learning deployments and API integrations. These microservices are decoupled from the portfolio and run on separate cloud infrastructure.
        </p>
      </div>

      {/* The Lab Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* 1. NLP Emotion Detection */}
        <div className="bg-light-navy rounded-md p-6 border border-slate/10 shadow-xl flex flex-col h-[450px]">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-bold text-lightest-slate">NLP Emotion Classification</h3>
              <p className="text-green font-mono text-sm mt-1">Hugging Face Inference API</p>
            </div>
            <ExternalLink size={20} className="text-slate hover:text-green cursor-pointer" />
          </div>
          
          <div className="flex-grow bg-navy rounded-md p-4 flex items-center justify-center border border-slate/10 text-slate font-mono text-sm">
            {/* <EmotionDetector /> WILL GO HERE */}
            [ Interactive Widget Loading... ]
          </div>
        </div>

        {/* 2. Binary Risk Predictor */}
        <div className="bg-light-navy rounded-md p-6 border border-slate/10 shadow-xl flex flex-col h-[450px]">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-bold text-lightest-slate">Binary Risk Predictor</h3>
              <p className="text-green font-mono text-sm mt-1">PythonAnywhere Backend</p>
            </div>
            <ExternalLink size={20} className="text-slate hover:text-green cursor-pointer" />
          </div>
          
          <div className="flex-grow bg-navy rounded-md p-4 flex items-center justify-center border border-slate/10 text-slate font-mono text-sm">
             {/* <RiskPredictor /> WILL GO HERE */}
            [ Interactive Widget Loading... ]
          </div>
        </div>

      </div>
    </main>
  );
}