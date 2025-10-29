import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

function Court() {
  const courtRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (courtRef.current) {
      courtRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={courtRef}>
      {/* Court Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 20]} />
        <meshStandardMaterial color="#1db5c4" />
      </mesh>

      {/* Court Lines */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[9.8, 0.1]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.01, -5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 0.1]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.01, 5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 0.1]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Glass Walls */}
      <mesh position={[-5, 2, 0]}>
        <boxGeometry args={[0.1, 4, 20]} />
        <meshPhysicalMaterial
          color="#88ccdd"
          transparent
          opacity={0.3}
          metalness={0.1}
          roughness={0.1}
        />
      </mesh>
      <mesh position={[5, 2, 0]}>
        <boxGeometry args={[0.1, 4, 20]} />
        <meshPhysicalMaterial
          color="#88ccdd"
          transparent
          opacity={0.3}
          metalness={0.1}
          roughness={0.1}
        />
      </mesh>

      {/* Net */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[10, 0.05, 0.05]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[0, 1, 0]}>
        <planeGeometry args={[10, 2]} />
        <meshStandardMaterial
          color="#444444"
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

const Court3D = () => {
  return (
    <div className="w-full h-[500px] rounded-2xl overflow-hidden shadow-large">
      <Canvas>
        <PerspectiveCamera makeDefault position={[15, 10, 15]} />
        <OrbitControls
          enablePan={false}
          minDistance={10}
          maxDistance={30}
          maxPolarAngle={Math.PI / 2}
        />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <directionalLight position={[-10, 10, -5]} intensity={0.5} />
        <Court />
        <gridHelper args={[30, 30, "#1db5c4", "#e0e0e0"]} position={[0, -0.01, 0]} />
      </Canvas>
    </div>
  );
};

export default Court3D;
