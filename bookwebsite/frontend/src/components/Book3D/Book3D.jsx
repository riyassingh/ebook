import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

export default function Book3D() {
  const { scene } = useGLTF("/models/book.glb"); // Ensure correct path

  return (
    <div className="flex justify-center items-center w-full h-[500px]">
      <Canvas
        camera={{ position: [0, 3, 10], fov: 45 }} // Adjusted camera distance & angle
        className="w-full h-full"
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={2} />

        {/* Properly Scaled 3D Book Model */}
        <primitive object={scene} scale={[1.2, 1.2, 1.2]} position={[0, -1, 0]} />

        {/* Smooth Controls for Better View */}
        <OrbitControls enableZoom={true} enablePan={false} maxDistance={15} minDistance={5} />
      </Canvas>
    </div>
  );
} 

