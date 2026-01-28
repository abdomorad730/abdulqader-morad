import React, { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

export function Computer(props) {
  const { nodes, materials } = useGLTF('assets/models/computer-optimized.glb')

  const memoMaterials = useMemo(() => ({
    desk: materials['ComputerDesk.001'],
    floppy: materials['FloppyDisk.001']
  }), [materials])

  return (
    <group {...props} dispose={null}>
      <group position={[-4.005, 67.549, 58.539]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube000_ComputerDesk_0001_1.geometry}
          material={memoMaterials.desk}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube000_ComputerDesk_0001_2.geometry}
          material={memoMaterials.floppy}
        />
      </group>
    </group>
  )
}

useGLTF.preload('assets/models/computer-optimized.glb')
