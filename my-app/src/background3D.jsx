import React, { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { createLight, createWater, createFloatingParticles, animateScene } from "./animations";

export default function Background3D() {
    const mountRef = useRef(null);
    const [lightOn, setLightOn] = useState(true);
    const [waterFlow, setWaterFlow] = useState(false);

    useEffect(() => {
        const mount = mountRef.current;

        // Scene
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x111111);

        // Camera
        const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        camera.position.set(0, 5, 10);

        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);

        // Controls (for debug, optional)
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableZoom = false;
        controls.enablePan = false;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.5;

        // Add animations
        const { light, bulb } = createLight(scene, [-3, 3, 0]);
        const water = createWater(scene, 50, 0);
        const particles = createFloatingParticles(scene, 200, 30);

        // Animation loop
        const animate = () => {
            requestAnimationFrame(animate);
            animateScene({ bulb, light, water, particles, lightOn, waterFlow });
            controls.update();
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            renderer.setSize(mount.clientWidth, mount.clientHeight);
            camera.aspect = mount.clientWidth / mount.clientHeight;
            camera.updateProjectionMatrix();
        };
        window.addEventListener("resize", handleResize);

        return () => {
            mount.removeChild(renderer.domElement);
            window.removeEventListener("resize", handleResize);
        };
    }, [lightOn, waterFlow]);

    return (
        <>
            <div
                ref={mountRef}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    zIndex: -1,
                }}
            />
            <div
                style={{
                    position: "fixed",
                    top: "20px",
                    left: "20px",
                    zIndex: 10,
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <button onClick={() => setLightOn(prev => !prev)} style={{ marginBottom: "10px" }}>
                    💡 Toggle Light
                </button>
                <button onClick={() => setWaterFlow(prev => !prev)}>🚰 Flow Water</button>
            </div>
        </>
    );
}
