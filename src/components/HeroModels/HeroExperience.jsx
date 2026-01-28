import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { Suspense } from "react";

import { Room } from "./My_room";
import HeroLights from "./HeroLights";
import Particles from "./particales";

const HeroExperience = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });

  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 45 }}
      dpr={isMobile ? 1 : [1, 1.5]}
      gl={{
        antialias: !isMobile,
        powerPreference: "high-performance",
      }}
      shadows={false}
    >
      {/* base ambient */}
      <ambientLight intensity={0.2} color="#1a1a40" />

      {/* controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={!isTablet}
        enableDamping
        dampingFactor={0.05}
        maxDistance={20}
        minDistance={5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2}
      />

      <Suspense fallback={null}>
        {/* lighting */}
        <HeroLights />

        {/* particles (desktop only) */}
        {!isMobile && <Particles count={60} />}

        {/* room */}
        <group
          scale={isMobile ? 0.7 : 1}
          position={[0, -3.5, 0]}
          rotation={[0, -Math.PI / 4, 0]}
        >
          <Room />
        </group>

        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default HeroExperience;
