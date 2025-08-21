import React, { Suspense } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { Model3DNodeData } from '../../types';

function Model({ url, scale, rotation }: { url: string, scale?: [number, number, number], rotation?: [number, number, number] }) {
  const { scene } = useGLTF(url);
  
  return (
    <primitive 
      object={scene} 
      scale={scale || [1, 1, 1]} 
      rotation={rotation || [0, 0, 0]} 
    />
  );
}


export function Model3DNode({ data, selected }: NodeProps) {
  const {
    modelUrl,
    cameraPosition = [0, 0, 5],
    interactive = true,
    scale = [1, 1, 1],
    rotation = [0, 0, 0]
  } = data as Model3DNodeData;

  return (
    <div className={`
      w-64 h-48 bg-white border-2 rounded-md shadow-sm overflow-hidden
      ${selected ? 'border-blue-500' : 'border-gray-300'}
      hover:shadow-md transition-shadow
    `}>
      <Handle type="target" position={Position.Left} />
      
      <div className="w-full h-full">
        <Canvas camera={{ position: cameraPosition }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          
          <Suspense fallback={null}>
            <Model url={modelUrl} scale={scale} rotation={rotation} />
          </Suspense>
          
          {interactive && <OrbitControls enableZoom={true} />}
        </Canvas>
      </div>
      
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

// Helper for preloading models
export const preloadModel = (url: string) => {
  useGLTF.preload(url);
};