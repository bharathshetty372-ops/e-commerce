import HeroSection from "@/components/landing/HeroSection";
import BrandsCarousel from "@/components/landing/BrandsCarousel";
import ProductsSection from "@/components/landing/ProductsSection";
import ModelViewer from "@/components/landing/ModelViewer";
import TrendingLooks from "@/components/landing/TrendingLooks";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <HeroSection />
      <BrandsCarousel />
      <ProductsSection />
      <ModelViewer />
      <TrendingLooks />
      <Footer />
    </div>
  );
};

export default Index;
