"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Palette } from "lucide-react";

const DESIGNS = [
  {
    id: 1,
    title: "Design Portfolio Piece",
    category: "Canva Design",
    link: "https://www.canva.com/design/DAGsBmL6Ats/g6Pa1qZ1mTEdqCSgqjprrw/edit?utm_content=DAGsBmL6Ats&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Brand Concept",
    category: "Canva Design",
    link: "https://www.canva.com/design/DAGrkMgiaUk/DCJuirpegBTIkov6MWXrdg/edit?utm_content=DAGrkMgiaUk&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Social Media Campaign",
    category: "Canva Design",
    link: "https://www.canva.com/design/DAGSUqDt3Gk/rAc8GtOS-50HljhyyyKjgg/edit?utm_content=DAGSUqDt3Gk&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Creative Layout",
    category: "Canva Design",
    link: "https://www.canva.com/design/DAGh_QZJAug/-1dH9hY0HztZ_Hh56tlMvw/edit?utm_content=DAGh_QZJAug&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 5,
    title: "Marketing Materials",
    category: "Canva Design",
    link: "https://www.canva.com/design/DAGW0xTpCD8/jEI3FtmkeXRSx-g2EdO68w/edit?utm_content=DAGW0xTpCD8&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 6,
    title: "Visual Identity",
    category: "Canva Design",
    link: "https://www.canva.com/design/DAGKU6_Zp04/sP6VC190-HnKcj6xWUGymw/edit?utm_content=DAGKU6_Zp04&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    image: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 7,
    title: "Digital Art Concept",
    category: "Canva Design",
    link: "https://www.canva.com/design/DAF521_PaK8/2lOXRZhbttJW3Z94tuoZxg/edit?utm_content=DAF521_PaK8&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
  },
];

export default function Designs() {
  return (
    <section className="relative z-20 bg-background py-24 px-6 md:px-12 lg:px-24 text-foreground">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 flex items-center justify-between"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 flex items-center gap-4">
              <Palette className="w-10 h-10 text-black/50 dark:text-white/50" />
              Creative Works
            </h2>
            <div className="h-[1px] w-full bg-black/10 dark:bg-white/10" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESIGNS.map((design, index) => (
            <motion.div
              key={design.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="group relative"
            >
              <a
                href={design.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative glass rounded-2xl overflow-hidden aspect-square flex flex-col justify-between p-6 transition-all duration-500 hover:border-white/10 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] cursor-pointer block"
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-500 z-10" />
                  <img 
                    src={design.image} 
                    alt={design.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                </div>

                <div className="relative z-10 flex justify-between items-start">
                  <span className="text-[10px] font-medium tracking-widest uppercase text-white/80 bg-black/40 px-3 py-1 rounded-full backdrop-blur-md">
                    {design.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="relative z-10 mt-auto transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white drop-shadow-lg">
                    {design.title}
                  </h3>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
