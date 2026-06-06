"use client";

import { motion, useTransform, MotionValue } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {

  // --- Section 1: 0% to 25% scroll ---
  // Fades out and moves up as we scroll past 25%
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -100]);

  // --- Section 2: 25% to 55% scroll ---
  // Fades in at 25%, fully visible at 35%, fades out at 55%
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
  const x2 = useTransform(scrollYProgress, [0.25, 0.55], [-50, 0]);

  // --- Section 3: 55% to 85% scroll ---
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.75, 0.85], [0, 1, 1, 0]);
  const x3 = useTransform(scrollYProgress, [0.55, 0.85], [50, 0]);

  // Global overlay darkness that increases towards the end of the scroll
  const overlayOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 0.8]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center items-center">
      {/* Background darkening transition at the end */}
      <motion.div 
        className="absolute inset-0 bg-background"
        style={{ opacity: overlayOpacity }}
      />

      <div className="relative w-full h-full max-w-7xl mx-auto px-6">
        {/* Section 1 */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center text-center"
          style={{ opacity: opacity1, y: y1 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-2xl mb-4">
            Jashwanth Aravapalli.
          </h1>
          <p className="text-xl md:text-2xl text-white/80 font-light tracking-wide">
            AI/ML Engineer & Developer.
          </p>
        </motion.div>

        {/* Section 2 */}
        <motion.div
          className="absolute inset-0 flex flex-col items-start justify-center text-left"
          style={{ opacity: opacity2, x: x2 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-xl max-w-2xl">
            I build intelligent <span className="text-blue-400">systems.</span>
          </h2>
        </motion.div>

        {/* Section 3 */}
        <motion.div
          className="absolute inset-0 flex flex-col items-end justify-center text-right"
          style={{ opacity: opacity3, x: x3 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-xl max-w-2xl">
            Bridging <span className="text-purple-400">AI</span> and <span className="text-emerald-400">engineering.</span>
          </h2>
        </motion.div>
      </div>
    </div>
  );
}
