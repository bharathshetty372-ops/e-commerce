import { motion } from "framer-motion";

const looks = [
  { title: "Main Character Energy ✨", desc: "Oversized blazer + crop top + chunky boots", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=600&fit=crop", tag: "Editor's Pick" },
  { title: "No Cap 🔥", desc: "Graphic tee + distressed denim + retro sneakers", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&h=600&fit=crop", tag: "Trending" },
  { title: "Desi Drip 🇮🇳", desc: "Fusion kurta + slim joggers + ethnic mojaris", image: "https://i.pinimg.com/236x/03/e8/0a/03e80a88107d9a679113eca9dec14a9e.jpg", tag: "Cultural" },
  { title: "Clean Aesthetic 🤍", desc: "Monochrome hoodie + tailored pants + white AF1s", image: "https://assets.vogue.com/photos/5891e0ebb482c0ea0e4db2a8/4:3/w_2560%2Cc_limit/02-lestrange.jpg", tag: "Minimal" },
  { title: "Y2K Revival 💿", desc: "Butterfly top + low-rise cargo + platform heels", image: "https://thenodmag.com/_next/image?url=https%3A%2F%2Fassets.thenodmag.com%2Fwebsite-assets%2FRishabh_b25defd3ca-usqnpircqrqatmi-3x4.jpg&w=2048&q=95", tag: "Retro" },
  { title: "Street King 👑", desc: "Bomber jacket + oversized tee + cargo shorts", image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&h=600&fit=crop", tag: "Streetwear" },
];

const TrendingLooks = () => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-5xl font-bold font-display mb-3">
          <span className="text-gradient-primary">Outfit Inspo</span>
        </h2>
        <p className="text-muted-foreground text-lg">Styled looks that slay — no filter needed 💅</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {looks.map((look, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className="group relative rounded-2xl overflow-hidden aspect-[4/5] cursor-pointer"
          >
            <img
              src={look.image}
              alt={look.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full bg-accent/80 backdrop-blur-sm text-accent-foreground text-xs font-semibold">
                {look.tag}
              </span>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-xl font-bold font-display text-foreground mb-1">{look.title}</h3>
              <p className="text-sm text-muted-foreground">{look.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TrendingLooks;
