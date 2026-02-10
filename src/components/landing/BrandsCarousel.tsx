import { motion } from "framer-motion";

const brands = [
  { name: "Bewakoof", vibe: "Quirky Streetwear", color: "#facc15" },
  { name: "Snitch", vibe: "Urban Edge", color: "#a855f7" },
  { name: "Urbanic", vibe: "Trendy Fits", color: "#ec4899" },
  { name: "H&M India", vibe: "Global Style", color: "#06b6d4" },
  { name: "FabIndia", vibe: "Ethnic Roots", color: "#f97316" },
  { name: "Global Desi", vibe: "Boho Fusion", color: "#10b981" },
  { name: "W", vibe: "Modern Ethnic", color: "#e11d48" },
  { name: "Bonkers Corner", vibe: "Pop Culture", color: "#8b5cf6" },
];

const BrandsCarousel = () => {
  return (
    <section className="py-20 overflow-hidden bg-gradient-section">
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold font-display text-center mb-3"
        >
          <span className="text-gradient-secondary">Brands We Vibe With</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center text-muted-foreground"
        >
          India's finest, all in one place ✨
        </motion.p>
      </div>

      {/* Infinite scroll row */}
      <div className="relative">
        <div className="flex animate-[scroll_30s_linear_infinite] gap-8 w-max">
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08, y: -5 }}
              className="flex-shrink-0 w-48 h-32 rounded-xl neon-border bg-card/50 backdrop-blur-sm flex flex-col items-center justify-center gap-2 cursor-pointer group transition-all duration-300 hover:border-opacity-100"
              style={{ borderColor: `${brand.color}33`, }}
            >
              <span
                className="text-2xl font-bold font-display transition-colors duration-300"
                style={{ color: brand.color }}
              >
                {brand.name}
              </span>
              <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                {brand.vibe}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </section>
  );
};

export default BrandsCarousel;
