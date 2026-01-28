import React, { useRef, useMemo } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import * as THREE from "three";

export function Room(props) {
  const { nodes, materials } = useGLTF("assets/models/optimized-room.glb");
  const screensRef = useRef();

  const matcapTexture = useTexture("assets/images/textures/mat1.png");

  const customMaterials = useMemo(
    () => ({
      curtain: new THREE.MeshStandardMaterial({ color: "#d90429" }),
      body: new THREE.MeshStandardMaterial({ map: matcapTexture }),
      table: new THREE.MeshStandardMaterial({ color: "#582f0e" }),
      radiator: new THREE.MeshStandardMaterial({ color: "#ffffff" }),
      pillow: new THREE.MeshStandardMaterial({ color: "#8338ec" }),
      chair: new THREE.MeshStandardMaterial({ color: "#000000" }),
      computer: new THREE.MeshStandardMaterial({ color: "#ffffff" }),
    }),
    [matcapTexture]
  );

  return (
    <group {...props} dispose={null}>
      <mesh geometry={nodes._________6_blinn1_0.geometry} material={customMaterials.curtain} />
      <mesh geometry={nodes.body1_blinn1_0.geometry} material={customMaterials.body} />
      <mesh geometry={nodes.cabin_blinn1_0.geometry} material={customMaterials.table} />
      <mesh geometry={nodes.chair_body_blinn1_0.geometry} material={customMaterials.chair} />
      <mesh geometry={nodes.comp_blinn1_0.geometry} material={customMaterials.computer} />

      {/* screens (for bloom) */}
      <mesh
        ref={screensRef}
        geometry={nodes.emis_lambert1_0.geometry}
        material={materials.lambert1}
      />

      <mesh geometry={nodes.handls_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.keyboard_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.kovrik_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.lamp_bl_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.lamp_white_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.miuse_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.monitor2_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.monitor3_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.pCylinder5_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.pillows_blinn1_0.geometry} material={customMaterials.pillow} />
      <mesh geometry={nodes.polySurface53_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.radiator_blinn1_0.geometry} material={customMaterials.radiator} />
      <mesh geometry={nodes.radiator_blinn1_0001.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.railing_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.red_bttns_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.red_vac_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.stylus_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.table_blinn1_0.geometry} material={customMaterials.table} />
      <mesh geometry={nodes.tablet_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.triangle_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.vac_black_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.vacuum1_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.vacuumgrey_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.vires_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.window_blinn1_0.geometry} material={materials.blinn1} />
      <mesh geometry={nodes.window4_phong1_0.geometry} material={materials.phong1} />
    </group>
  );
}

useGLTF.preload("assets/models/optimized-room.glb");
