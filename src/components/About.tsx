"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative z-20 bg-background py-24 px-6 md:px-12 lg:px-24 text-foreground">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
            About Me
          </h2>
          <div className="h-[1px] w-full bg-black/10 dark:bg-white/10" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-8">Education</h2>
            <div className="space-y-6">
              <div className="glass p-6 rounded-2xl border border-black/10 dark:border-white/10">
                <h3 className="text-xl font-semibold text-foreground">B.E in Computer Science</h3>
                <p className="text-black/60 dark:text-white/60">Keshav Memorial Engineering College | CGPA: 7.5</p>
              </div>
              <div className="glass p-6 rounded-2xl border border-black/10 dark:border-white/10">
                <h3 className="text-xl font-semibold text-foreground">Intermediate</h3>
                <p className="text-black/60 dark:text-white/60">Narayana Junior College | 73.5%</p>
              </div>
              <div className="glass p-6 rounded-2xl border border-black/10 dark:border-white/10">
                <h3 className="text-xl font-semibold text-foreground">SSC</h3>
                <p className="text-black/60 dark:text-white/60">Narayana Olympiad High School | GPA: 10</p>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mt-16 mb-8">Experience</h2>
            <div className="glass p-8 rounded-2xl border border-black/10 dark:border-white/10 space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Head of Public Relations Team</h3>
                <p className="text-black/60 dark:text-white/60 mb-4">Keshav Memorial Engineering College</p>
                <ul className="list-disc list-inside text-black/80 dark:text-white/80 space-y-2">
                  <li>Led public relations initiatives, events, and college community engagement campaigns.</li>
                  <li>Coordinated across teams to design promotional media and boost campus engagement.</li>
                </ul>
              </div>

              <div className="h-[1px] w-full bg-black/10 dark:bg-white/10" />

              <div>
                <h3 className="text-xl font-semibold text-foreground">Freelancer</h3>
                <p className="text-black/60 dark:text-white/60 mb-4">Digital Design & Video Editing</p>
                <ul className="list-disc list-inside text-black/80 dark:text-white/80 space-y-2">
                  <li>Delivered 100+ Posters to an interior design company for marketing using Canva.</li>
                  <li>Edited 50+ Videos using CapCut, Adobe Premiere Pro, and VN Editor.</li>
                </ul>
              </div>

              <div className="h-[1px] w-full bg-black/10 dark:bg-white/10" />

              <div>
                <h3 className="text-xl font-semibold text-foreground">Startup Growth Strategist & Head of Campus</h3>
                <p className="text-black/60 dark:text-white/60 mb-4">
                  TG10x |{" "}
                  <a 
                    href="https://campus.tg10x.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-foreground transition-colors underline decoration-dotted"
                  >
                    campus.tg10x.com
                  </a>
                </p>
                <ul className="list-disc list-inside text-black/80 dark:text-white/80 space-y-2">
                  <li>Spearheaded campus growth strategies, fostering entrepreneurship and startup ecosystems among students.</li>
                  <li>Managed outreach, campus ambassador networks, and collaborative ecosystem initiatives.</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-8">Technical Skills</h2>
            <div className="glass p-6 rounded-2xl border border-black/10 dark:border-white/10 space-y-4 text-black/80 dark:text-white/80">
              <p><strong className="text-foreground">Languages:</strong> Python, Java</p>
              <p><strong className="text-foreground">Machine Learning:</strong> CNN, Vision Transformers, Image Classification</p>
              <p><strong className="text-foreground">Libraries/Tools:</strong> TensorFlow / PyTorch, OpenCV, NumPy, Pandas, scikit-learn, Streamlit</p>
              <p><strong className="text-foreground">Web:</strong> HTML, CSS, JavaScript</p>
              <p><strong className="text-foreground">Database:</strong> MySQL</p>
              <p><strong className="text-foreground">Design & Content Tools:</strong> Canva, Figma, Adobe Premier Pro, CapCut, VN Editor, AI Content Tools</p>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mt-16 mb-8">Non-Technical Skills</h2>
            <div className="glass p-6 rounded-2xl border border-black/10 dark:border-white/10">
              <ul className="list-disc list-inside text-black/80 dark:text-white/80 space-y-2">
                <li><strong>Problem Solving:</strong> Break down complex problems into structured solutions</li>
                <li><strong>Communication:</strong> Clearly explain technical concepts in teams and presentations</li>
                <li><strong>Adaptability:</strong> Quickly learn and apply new tools and technologies</li>
                <li><strong>Time Management:</strong> Handle multiple projects with deadlines effectively</li>
              </ul>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mt-16 mb-8">Extra-Curricular</h2>
            <div className="glass p-6 rounded-2xl border border-black/10 dark:border-white/10">
              <ul className="list-disc list-inside text-black/80 dark:text-white/80 space-y-2">
                <li>Keyboard Player</li>
                <li>Travel Enthusiast</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
