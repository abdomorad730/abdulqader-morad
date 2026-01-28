import * as THREE from "three";
import { useMemo } from "react";
import { useThree } from "@react-three/fiber";

const HeroLights = () => {
  const { viewport } = useThree();
  const isMobile = viewport.width < 6;

  const areaLight = useMemo(
    () => new THREE.RectAreaLight("#a259ff", 6, 3, 2),
    []
  );

  return (
    <>
      {/* key light */}
      <spotLight
        position={[2, 5, 6]}
        angle={0.18}
        penumbra={0.3}
        intensity={isMobile ? 35 : 70}
        color="white"
      />

      {/* cool rim light */}
      <spotLight
        position={[4, 5, 4]}
        angle={0.25}
        penumbra={0.4}
        intensity={isMobile ? 20 : 35}
        color="#4cc9f0"
      />

      {/* purple fill */}
      <spotLight
        position={[-3, 5, 5]}
        angle={0.35}
        penumbra={0.8}
        intensity={isMobile ? 25 : 45}
        color="#9d4edd"
      />

      {/* area light */}
      <primitive
        object={areaLight}
        position={[1, 3, 4]}
        rotation={[-Math.PI / 4, Math.PI / 4, 0]}
      />

      {/* atmospheric points (desktop only) */}
      {!isMobile && (
        <>
          <pointLight position={[0, 1, 0]} intensity={6} color="#7209b7" />
          <pointLight position={[1, 2, -2]} intensity={6} color="#0d00a4" />
        </>
      )}
    </>
  );
};

export default HeroLights;
