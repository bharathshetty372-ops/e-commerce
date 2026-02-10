import { useState } from "react";
import { motion } from "framer-motion";
import ProductCard, { type Product } from "./ProductCard";

const products: Product[] = [
  { id: 1, name: "Oversized Graphic Tee", brand: "Bewakoof", price: 599, originalPrice: 999, category: "Streetwear", image: "https://i.pinimg.com/736x/da/4e/77/da4e778f68da7d1a40a65eccff821b9e.jpg", tag: "Trending 🔥" },
  { id: 2, name: "Cargo Joggers", brand: "Snitch", price: 1499, originalPrice: 2499, category: "Streetwear", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=600&fit=crop", tag: "New Drop" },
  { id: 3, name: "Ethnic Fusion Kurta", brand: "FabIndia", price: 2999, category: "Ethnic Fusion", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=600&fit=crop" },
  { id: 4, name: "Cropped Hoodie", brand: "H&M India", price: 1299, originalPrice: 1999, category: "Urban Basics", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=600&fit=crop" },
  { id: 5, name: "Boho Maxi Dress", brand: "Global Desi", price: 3499, category: "Ethnic Fusion", image: "http://www.nounclub.com/cdn/shop/files/JAGO0391_2.jpg?v=1697168745&width=800", tag: "Best Seller" },
  { id: 6, name: "Streetwear Jacket", brand: "Bonkers Corner", price: 2499, originalPrice: 3999, category: "Streetwear", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=600&fit=crop" },
  { id: 7, name: "Printed Palazzo Set", brand: "W", price: 1999, category: "Ethnic Fusion", image: "https://www.azafashions.com/blog/wp-content/uploads/2024/11/featured-iamge-2.jpg" },
  { id: 8, name: "Urban Sneakers", brand: "Urbanic", price: 2999, originalPrice: 4499, category: "Urban Basics", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=600&fit=crop", tag: "40% OFF" },
  { id: 9, name: "Tie-Dye Co-ord Set", brand: "Bewakoof", price: 1199, originalPrice: 1799, category: "Streetwear", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop" },
  { id: 10, name: "Minimalist Kurti", brand: "FabIndia", price: 1499, category: "Ethnic Fusion", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=600&fit=crop" },
  { id: 11, name: "Puffer Vest", brand: "Snitch", price: 1999, originalPrice: 2999, category: "Urban Basics", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=600&fit=crop" },
  { id: 12, name: "Anime Print Tee", brand: "Bonkers Corner", price: 799, originalPrice: 1299, category: "Streetwear", image: "https://m.media-amazon.com/images/I/81yzyJMIf9L._AC_UY1100_.jpg", tag: "Collab 🎨" },
];

const categories = ["All", "Streetwear", "Ethnic Fusion", "Urban Basics"];

const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? products : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-20 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-5xl font-bold font-display mb-3">
          <span className="text-gradient-primary">The Drop</span>
        </h2>
        <p className="text-muted-foreground text-lg">Curated fits that hit different 💫</p>
      </motion.div>

      {/* Category filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-3 mb-12"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat
              ? "bg-primary text-primary-foreground glow-purple"
              : "neon-border text-muted-foreground hover:text-foreground hover:bg-muted/30"
              }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductsSection;
