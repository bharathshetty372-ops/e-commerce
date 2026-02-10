import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Torus, Box } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

function FloatingShape({ position, color, speed = 1, size = 1 }: { position: [number, number, number]; color: string; speed?: number; size?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed) * 0.3;
      meshRef.current.rotation.y = Math.cos(state.clock.elapsedTime * speed * 0.8) * 0.4;
    }
  });
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={2}>
      <Sphere ref={meshRef} args={[size, 32, 32]} position={position}>
        <MeshDistortMaterial color={color} distort={0.4} speed={2} roughness={0.2} metalness={0.8} />
      </Sphere>
    </Float>
  );
}

function FloatingTorus({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.5;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * speed) * 0.3;
    }
  });
  return (
    <Float speed={speed} rotationIntensity={1} floatIntensity={1.5}>
      <Torus ref={meshRef} args={[0.8, 0.3, 16, 32]} position={position}>
        <meshStandardMaterial color={color} roughness={0.1} metalness={0.9} emissive={color} emissiveIntensity={0.2} />
      </Torus>
    </Float>
  );
}

function FloatingBox({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.5;
    }
  });
  return (
    <Float speed={speed} rotationIntensity={0.8} floatIntensity={2}>
      <Box ref={meshRef} args={[0.7, 0.7, 0.7]} position={position}>
        <meshStandardMaterial color={color} roughness={0.15} metalness={0.85} emissive={color} emissiveIntensity={0.15} />
      </Box>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#a855f7" />
      <pointLight position={[-5, -5, 5]} intensity={0.8} color="#ec4899" />
      <pointLight position={[0, 5, -5]} intensity={0.6} color="#06b6d4" />

      <FloatingShape position={[-3, 1, 0]} color="#a855f7" speed={0.8} size={0.9} />
      <FloatingShape position={[3, -1, -1]} color="#ec4899" speed={1.2} size={0.7} />
      <FloatingShape position={[0, 2, -2]} color="#06b6d4" speed={1} size={0.5} />
      <FloatingTorus position={[-2, -1.5, -1]} color="#a855f7" speed={0.6} />
      <FloatingTorus position={[2.5, 1.5, -2]} color="#ec4899" speed={0.9} />
      <FloatingBox position={[1, -2, 0]} color="#06b6d4" speed={0.7} />
      <FloatingBox position={[-1.5, 2.5, -1]} color="#facc15" speed={1.1} />
    </>
  );
}

const HeroSection = () => {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
          <Scene />
        </Canvas>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-background/40 via-background/60 to-background" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full neon-border text-sm font-medium text-neon-purple mb-6 tracking-wider uppercase">
            🔥 New Season Drop
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold font-display leading-tight mb-6"
        >
          <span className="text-gradient-primary">Drip Different.</span>
          <br />
          <span className="text-foreground">Shop Indian.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          India's hottest streetwear, ethnic fusion & urban fits — curated for the culture. No cap. 🇮🇳
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={scrollToProducts}
            className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg glow-purple hover:scale-105 transition-transform duration-300"
          >
            Explore the Drop →
          </button>
          <button
            onClick={() => document.getElementById("runway")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 rounded-full neon-border text-foreground font-semibold text-lg hover:bg-muted/30 transition-all duration-300"
          >
            Virtual Runway 🎭
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 rounded-full neon-border flex justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
