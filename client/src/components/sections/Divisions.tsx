import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import marketingImg from "@assets/generated_images/creative_agency_abstract_visual_amber_navy.png";
import vitaImg from "@assets/generated_images/premium_water_brand_abstract_visual_teal.png";

const divisions = [
  {
    id: "marketing",
    name: "Yuvi Marketing",
    tagline: "We Don’t Advertise. We Amplify.",
    description: "Brand Strategy, Creative Direction, Digital Marketing, Content, Campaigns.",
    image: marketingImg,
    accent: "from-amber-500/20 to-blue-900/20",
    border: "hover:border-amber-500/50",
    textAccent: "text-amber-500",
  },
  {
    id: "vita",
    name: "Yuvi Vita",
    tagline: "Pure by Nature, Premium by Design.",
    description: "Custom-branded premium drinking water for businesses, events, and wellness spaces.",
    image: vitaImg,
    accent: "from-teal-500/20 to-cyan-900/20",
    border: "hover:border-teal-500/50",
    textAccent: "text-teal-400",
  }
];

export default function Divisions() {
  return (
    <section id="divisions" className="py-24 bg-black/50">
      <div className="container px-6 mx-auto">
        <motion.div 
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4">Our Divisions</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Specialized arms operating with autonomy and united by excellence.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {divisions.map((division, index) => (
            <motion.div
              key={division.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-card ${division.border} transition-colors duration-500 h-[500px] flex flex-col justify-end`}
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-105">
                <img 
                  src={division.image} 
                  alt={division.name} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${division.accent} via-black/60 to-black/80`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-8 md:p-12 transform transition-transform duration-500 group-hover:-translate-y-2">
                <div className={`text-sm font-bold tracking-widest uppercase mb-2 ${division.textAccent}`}>
                  Division 0{index + 1}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 font-heading">
                  {division.name}
                </h3>
                <p className="text-xl text-gray-200 italic font-light mb-6 opacity-90">
                  "{division.tagline}"
                </p>
                <p className="text-gray-400 mb-8 max-w-md line-clamp-3 group-hover:line-clamp-none transition-all">
                  {division.description}
                </p>

                <a 
                  href="#" 
                  className="inline-flex items-center gap-2 text-white font-medium hover:gap-4 transition-all group/link"
                >
                  Visit Website 
                  <span className={`p-1 rounded-full border border-white/20 group-hover/link:bg-white group-hover/link:text-black transition-colors`}>
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
