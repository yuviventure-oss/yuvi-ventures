import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Divisions from "@/components/sections/Divisions";
import { motion, useScroll, useSpring } from "framer-motion";

// Import images directly using the @assets alias to ensure Vite handles them correctly
import vita1 from "@assets/yuvi_vita_1767680435049.png";
import vita2 from "@assets/yuvi_vita_1767680497536.png";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary-foreground">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-blue-500 to-amber-500 origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Divisions />
        
        {/* Placeholder for Projects/Contact to fill space */}
        <section id="projects" className="py-24 bg-card/50">
          <div className="container px-6 mx-auto text-center">
            <h2 className="text-3xl font-heading font-bold text-white mb-8">Latest Projects</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10 hover:border-primary/50 transition-all">
                <img 
                  src={vita1} 
                  alt="Yuvi Vita Premium Packaging" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6 text-left">
                  <h3 className="text-white font-bold text-lg">Yuvi Vita Branding</h3>
                  <p className="text-gray-400 text-sm">Premium packaging design for luxury hydration.</p>
                </div>
              </div>
              <div className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10 hover:border-primary/50 transition-all bg-gradient-to-br from-card to-background">
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                <div className="relative h-full flex flex-col items-center justify-center p-8 text-center z-20">
                  <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform bg-primary/5">
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3 font-heading tracking-tight">Yuvi Marketing</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Data-driven growth strategies and premium digital presence for the next generation of brands.
                  </p>
                  <div className="mt-8 pt-6 border-t border-white/5 w-full">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold">Active Division</span>
                  </div>
                </div>
              </div>
              <div className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10 hover:border-primary/50 transition-all bg-gradient-to-br from-card to-background flex flex-col items-center justify-center p-8 text-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_0%,_transparent_70%)] opacity-5 group-hover:opacity-10 transition-opacity" />
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3 font-heading tracking-tight">Future Ventures</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    We are constantly exploring new horizons. Stay tuned for our upcoming premium brand launches.
                  </p>
                  <div className="mt-8 pt-6 border-t border-white/5 w-full">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-primary/60 font-bold">Coming Soon</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5 rounded-full blur-[150px] transform translate-y-1/2" />
            <div className="container px-6 mx-auto relative z-10 text-center">
                <h2 className="text-4xl font-heading font-bold text-white mb-6">Ready to Build the Future?</h2>
                <p className="text-gray-400 mb-10 max-w-xl mx-auto">
                    Whether you need creative direction or premium products, Yuvi Ventures delivers excellence.
                </p>
                <div className="flex flex-col items-center gap-4">
                    <a 
                        href="mailto:yuviventure@gmail.com"
                        className="inline-block bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-colors"
                        data-testid="button-get-in-touch"
                    >
                        Get in Touch
                    </a>
                    <button 
                        onClick={() => {
                            navigator.clipboard.writeText('yuviventure@gmail.com');
                            alert('Email copied to clipboard!');
                        }}
                        className="text-gray-500 hover:text-white text-sm transition-colors cursor-pointer"
                        data-testid="button-copy-email"
                    >
                        yuviventure@gmail.com (Click to copy)
                    </button>
                </div>
            </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
