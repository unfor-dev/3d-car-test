/**
 * Scene Component
 * ===============
 * 3D scene komponenti - Canvas va barcha 3D elementlar.
 */

import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import './styles.css'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
// import Model1 from './Model1'
import M5 from './m5.jsx'
// import Model2 from './Model2'
import CameraAnimation from './CameraAnimation'
import Effects from './Effects'
// import Model3 from './Model3'
// import FlyingStars from './FlyingStars'

function Scene({ onProjectClick }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4], fov: 45, near: 0.01, far: 200 }}
      gl={{
        antialias: true,
        stencil: false,
        powerPreference: 'high-performance',
        failIfMajorPerformanceCaveat: false,
        depth: true,
      }}
      shadows={false}
      flat
    >
      <Suspense fallback={
        <mesh>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshBasicMaterial color="#333333" wireframe />
        </mesh>
      }>
        <OrbitControls />
        <group>
          {/* <Model1 scale={1.3} position={[0, -4, 1.3]} rotation={[-0.1, -0.1, 0]} /> */}
          <M5 scale={1.2} position={[1.2, -1, 0.7]} rotation={[0, -2.95, 0]} />
          <mesh scale={4} position={[0, -0.98, 0]} rotation={[-1.57, 0, 0]}>
            <planeGeometry args={[3, 2.5]} />
            <meshBasicMaterial color="#252525" />
          </mesh>
          {/* <Model2 scale={3.3} />
          <Model3 scale={0.02} position={[0, -50.45, 2.136]} rotation={[1.5, 0, 0]} onProjectClick={onProjectClick} /> */}
        </group>

        {/* Environment */}
        <Suspense fallback={null}>
            <Environment resolution={512}>
              {/* Ceiling */}
              <Lightformer intensity={4} rotation-x={Math.PI / 2} position={[0, 4, -9]} scale={[10, 1, 1]} />
              <Lightformer intensity={4} rotation-x={Math.PI / 2} position={[0, 4, -6]} scale={[10, 1, 1]} />
              <Lightformer intensity={4} rotation-x={Math.PI / 2} position={[0, 4, -3]} scale={[10, 1, 1]} />
              <Lightformer intensity={4} rotation-x={Math.PI / 2} position={[0, 4, 0]} scale={[10, 1, 1]} />
              <Lightformer intensity={4} rotation-x={Math.PI / 2} position={[0, 4, 3]} scale={[10, 1, 1]} />
              <Lightformer intensity={4} rotation-x={Math.PI / 2} position={[0, 4, 6]} scale={[10, 1, 1]} />
              <Lightformer intensity={4} rotation-x={Math.PI / 2} position={[0, 4, 9]} scale={[10, 1, 1]} />
              {/* Sides */}
              <Lightformer intensity={4} rotation-y={Math.PI / 2} position={[-50, 2, 0]} scale={[100, 2, 1]} />
              <Lightformer intensity={4} rotation-y={-Math.PI / 2} position={[50, 2, 0]} scale={[100, 2, 1]} />
              {/* Key */}
              <Lightformer form="ring" color="white" intensity={10} scale={2} position={[10, 5, 10]} onUpdate={(self) => self.lookAt(0, 0, 0)} />
            </Environment>
        </Suspense>

        {/* <FlyingStars /> */}
        <Effects />
        <CameraAnimation />
      </Suspense>
    </Canvas>
  )
}

export default Scene
