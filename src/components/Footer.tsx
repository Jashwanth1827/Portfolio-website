export default function Footer() {
  return (
    <footer className="relative z-20 bg-background py-12 px-6 border-t border-black/10 dark:border-white/10 text-foreground">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tighter">Jashwanth Aravapalli</h2>
          <p className="text-black/60 dark:text-white/60">AI/ML Engineer & Developer</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-black/80 dark:text-white/80 text-sm">
          <a href="mailto:aravapallijashwanth18@gmail.com" className="hover:text-black dark:hover:text-white transition-colors">
            aravapallijashwanth18@gmail.com
          </a>
          <a href="tel:+919963206365" className="hover:text-black dark:hover:text-white transition-colors">
            +91 9963206365
          </a>
          <a href="https://linkedin.com/in/jashwanth-aravapalli" target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
