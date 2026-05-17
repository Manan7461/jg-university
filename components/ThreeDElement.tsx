"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { TorusKnot, MeshDistortMaterial, Float, Stars } from "@react-three/drei";
import * as THREE from "three";

// Animated torus knot with gold material
function GoldTorusKnot() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
            <mesh ref={meshRef} castShadow>
                <torusKnotGeometry args={[1.2, 0.35, 200, 32, 2, 3]} />
                <MeshDistortMaterial
                    color="#F5A623"
                    emissive="#D4891A"
                    emissiveIntensity={0.3}
                    metalness={0.9}
                    roughness={0.1}
                    distort={0.15}
                    speed={2}
                />
            </mesh>
        </Float>
    );
}

// Orbiting ring
function OrbitRing() {
    const ringRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (ringRef.current) {
            ringRef.current.rotation.x = Math.PI / 3 + state.clock.elapsedTime * 0.2;
            ringRef.current.rotation.z = state.clock.elapsedTime * 0.15;
        }
    });

    return (
        <mesh ref={ringRef}>
            <torusGeometry args={[2.2, 0.04, 16, 100]} />
            <meshStandardMaterial
                color="#F5A623"
                emissive="#F5A623"
                emissiveIntensity={0.4}
                transparent
                opacity={0.6}
            />
        </mesh>
    );
}

// Small floating spheres
function FloatingSpheres() {
    const positions: [number, number, number][] = [
        [2.5, 1.5, 0],
        [-2.5, -1, 0.5],
        [1.5, -2, -0.5],
        [-1.5, 2, -1],
    ];

    return (
        <>
            {positions.map((pos, i) => (
                <Float key={i} speed={1.5 + i * 0.3} floatIntensity={0.8}>
                    <mesh position={pos}>
                        <sphereGeometry args={[0.12, 16, 16]} />
                        <meshStandardMaterial
                            color="#FFD166"
                            emissive="#F5A623"
                            emissiveIntensity={0.6}
                            metalness={1}
                            roughness={0}
                        />
                    </mesh>
                </Float>
            ))}
        </>
    );
}

export default function ThreeDElement() {
    return (
        <div className="w-full h-full" style={{ minHeight: "400px" }}>
            <Canvas
                camera={{ position: [0, 0, 6], fov: 50 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
            >
                <Suspense fallback={null}>
                    {/* Lighting */}
                    <ambientLight intensity={0.4} />
                    <pointLight position={[5, 5, 5]} intensity={1.5} color="#F5A623" />
                    <pointLight position={[-5, -5, -5]} intensity={0.8} color="#4A90D9" />
                    <spotLight
                        position={[0, 8, 0]}
                        angle={0.4}
                        penumbra={0.5}
                        intensity={1}
                        color="#ffffff"
                    />

                    {/* Stars background */}
                    <Stars
                        radius={30}
                        depth={20}
                        count={300}
                        factor={2}
                        saturation={0}
                        fade
                        speed={0.5}
                    />

                    {/* Main 3D elements */}
                    <GoldTorusKnot />
                    <OrbitRing />
                    <FloatingSpheres />
                </Suspense>
            </Canvas>
        </div>
    );
}
