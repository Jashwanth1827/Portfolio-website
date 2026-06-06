"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "MediSecure AI",
    category: "AI & Health Tech",
    description: "Predictive health insurance calculator estimating premiums using ML, integrated with a gamified wellness tracker and AI health assistant.",
    link: "https://medi-secure-ai.vercel.app",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Fraud Shield AI",
    category: "Machine Learning",
    description: "Real-time transaction risk scoring system (0–100) for fraud detection with ~85% classification accuracy.",
    link: "https://fraud-detection-device-analysis-production.up.railway.app/dashboard",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Resilient Vision Transformer",
    category: "Deep Learning",
    description: "Modified Vision Transformer (ViT) with dynamic model switching, improving accuracy by ~5–8%.",
    link: "https://jashcool-18-rduav-segmentation.hf.space/",
    image: "https://images.unsplash.com/photo-1527334919515-b8dee906a34b?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Skin Disease Classification",
    category: "Deep Learning",
    description: "Built deep learning models for classification of skin diseases from images.",
    link: "https://jashcool-18-skin-disease-classifier.hf.space/",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=800",
  },
];

export default function Projects() {
  return (
    <section className="relative z-20 bg-background min-h-screen py-24 px-6 md:px-12 lg:px-24 text-foreground">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
            Selected Work
          </h2>
          <div className="h-[1px] w-full bg-black/10 dark:bg-white/10" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="group relative"
            >
              {/* Glassmorphic Card */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative glass rounded-2xl overflow-hidden aspect-[4/3] flex flex-col justify-between p-8 transition-all duration-500 hover:border-white/10 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] cursor-pointer block"
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/30 transition-colors duration-500 z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                </div>

                <div className="relative z-10 flex justify-between items-start">
                  <span className="text-xs font-medium tracking-widest uppercase text-white/80 bg-black/40 px-3 py-1 rounded-full backdrop-blur-md">
                    {project.category}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>

                <div className="relative z-10 mt-auto transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3 text-white drop-shadow-lg">
                    {project.title}
                  </h3>
                  <p className="text-white/90 text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 drop-shadow-md">
                    {project.description}
                  </p>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
