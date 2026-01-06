import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="container px-6 mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary font-bold tracking-widest uppercase mb-4 text-sm">Who We Are</h2>
            <h3 className="text-4xl md:text-5xl font-bold font-heading text-white leading-tight mb-8">
              Fueling ventures that <br />
              <span className="text-gray-500">define industries.</span>
            </h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-xl text-gray-300 leading-relaxed border-l-2 border-primary/50 pl-6">
              "Yuvi Ventures is a multi-disciplinary parent company committed to building 
              meaningful, modern brands that connect with culture, wellness, and innovation."
            </p>
            <p className="text-gray-400 font-light leading-relaxed pl-6">
              We serve as the foundation and fuel behind ventures that range from creative 
              marketing strategies to lifestyle-focused consumer goods. Our approach combines 
              futuristic vision with grounded execution.
            </p>
          </motion.div>
        </div>

        {/* Stats or Values */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 border-t border-white/5 pt-12">
          {[
            { label: "Founded", value: "2025" },
            { label: "Ventures", value: "2+" },
            { label: "Clients", value: "Global" },
            { label: "Mission", value: "Impact" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="text-center md:text-left"
            >
              <h4 className="text-3xl font-bold text-white mb-1 font-heading">{stat.value}</h4>
              <p className="text-sm text-gray-500 uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
