import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, MeshDistortMaterial, RoundedBox, Cylinder, Sphere, Float } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

const outfits = [
  { name: "Streetwear Drip", colors: { top: "#a855f7", bottom: "#1e1b4b", shoes: "#facc15" }, desc: "Oversized tee + Cargo pants + Fresh kicks" },
  { name: "Ethnic Fusion", colors: { top: "#ec4899", bottom: "#701a75", shoes: "#f97316" }, desc: "Modern kurta + Slim fit pants + Mojaris" },
  { name: "Urban Minimal", colors: { top: "#06b6d4", bottom: "#0f172a", shoes: "#10b981" }, desc: "Clean hoodie + Black denim + White sneakers" },
  { name: "Y2K Retro", colors: { top: "#facc15", bottom: "#7c2d12", shoes: "#e11d48" }, desc: "Crop jacket + Low-rise cargo + Platform boots" },
];

function Mannequin({ outfit }: { outfit: typeof outfits[0] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Head */}
      <Sphere args={[0.35, 32, 32]} position={[0, 2.4, 0]}>
        <meshStandardMaterial color="#d4a574" roughness={0.6} metalness={0.1} />
      </Sphere>

      {/* Torso / Top */}
      <RoundedBox args={[1, 1.3, 0.5]} position={[0, 1.3, 0]} radius={0.1}>
        <meshStandardMaterial color={outfit.colors.top} roughness={0.3} metalness={0.5} />
      </RoundedBox>

      {/* Arms */}
      <Cylinder args={[0.12, 0.1, 1]} position={[-0.65, 1.3, 0]} rotation={[0, 0, 0.2]}>
        <meshStandardMaterial color={outfit.colors.top} roughness={0.3} metalness={0.5} />
      </Cylinder>
      <Cylinder args={[0.12, 0.1, 1]} position={[0.65, 1.3, 0]} rotation={[0, 0, -0.2]}>
        <meshStandardMaterial color={outfit.colors.top} roughness={0.3} metalness={0.5} />
      </Cylinder>

      {/* Legs / Bottom */}
      <Cylinder args={[0.18, 0.14, 1.2]} position={[-0.2, 0, 0]}>
        <meshStandardMaterial color={outfit.colors.bottom} roughness={0.4} metalness={0.3} />
      </Cylinder>
      <Cylinder args={[0.18, 0.14, 1.2]} position={[0.2, 0, 0]}>
        <meshStandardMaterial color={outfit.colors.bottom} roughness={0.4} metalness={0.3} />
      </Cylinder>

      {/* Shoes */}
      <RoundedBox args={[0.25, 0.15, 0.4]} position={[-0.2, -0.65, 0.05]} radius={0.05}>
        <meshStandardMaterial color={outfit.colors.shoes} roughness={0.2} metalness={0.6} />
      </RoundedBox>
      <RoundedBox args={[0.25, 0.15, 0.4]} position={[0.2, -0.65, 0.05]} radius={0.05}>
        <meshStandardMaterial color={outfit.colors.shoes} roughness={0.2} metalness={0.6} />
      </RoundedBox>
    </group>
  );
}

function StageLight() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <spotLight position={[3, 5, 3]} angle={0.4} penumbra={0.5} intensity={1.5} color="#a855f7" />
      <spotLight position={[-3, 5, 3]} angle={0.4} penumbra={0.5} intensity={1} color="#ec4899" />
      <pointLight position={[0, -2, 3]} intensity={0.5} color="#06b6d4" />

      {/* Stage platform */}
      <Cylinder args={[2, 2.2, 0.15, 64]} position={[0, -1.3, 0]}>
        <meshStandardMaterial color="#1a1a2e" roughness={0.1} metalness={0.9} />
      </Cylinder>
    </>
  );
}

const ModelViewer = () => {
  const [activeOutfit, setActiveOutfit] = useState(0);

  return (
    <section id="runway" className="py-20 bg-gradient-dark">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-5xl font-bold font-display mb-3">
            <span className="text-gradient-secondary">Virtual Runway</span>
          </h2>
          <p className="text-muted-foreground text-lg">Rotate, explore & switch looks 🎭</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* 3D Viewer */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-square max-h-[500px] rounded-2xl neon-border overflow-hidden bg-card/30"
          >
            <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
              <Suspense fallback={null}>
                <StageLight />
                <Mannequin outfit={outfits[activeOutfit]} />
                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  minPolarAngle={Math.PI / 4}
                  maxPolarAngle={Math.PI / 1.8}
                />
              </Suspense>
            </Canvas>
          </motion.div>

          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold font-display text-foreground mb-6">Switch Looks</h3>
            {outfits.map((outfit, i) => (
              <button
                key={i}
                onClick={() => setActiveOutfit(i)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                  activeOutfit === i
                    ? "bg-primary/20 neon-border glow-purple"
                    : "bg-card/50 neon-border hover:bg-muted/30"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex gap-1.5">
                    {Object.values(outfit.colors).map((c, j) => (
                      <div key={j} className="w-5 h-5 rounded-full border border-border" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{outfit.name}</p>
                    <p className="text-sm text-muted-foreground">{outfit.desc}</p>
                  </div>
                </div>
              </button>
            ))}
            <p className="text-sm text-muted-foreground mt-4">💡 Drag the model to rotate it</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ModelViewer;
