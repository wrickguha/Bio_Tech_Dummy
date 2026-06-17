import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const DNAHelix: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasError, setHasError] = useState(false);

  // Fallback 2D Canvas Animation if WebGL fails
  useEffect(() => {
    if (!hasError || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = canvas.width = containerRef.current.clientWidth || 300;
    let height = canvas.height = containerRef.current.clientHeight || 300;

    let angle = 0;
    const strandCount = 20;
    const amplitude = 45;
    const speed = 0.015;

    const handleResize = () => {
      if (!containerRef.current) return;
      width = canvas.width = containerRef.current.clientWidth || 300;
      height = canvas.height = containerRef.current.clientHeight || 300;
    };
    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const spacing = (height - 60) / strandCount;

      for (let i = 0; i < strandCount; i++) {
        const t = (i / strandCount) * Math.PI * 4 + angle;
        const y = 30 + i * spacing;

        const xA = centerX + Math.cos(t) * amplitude;
        const xB = centerX + Math.cos(t + Math.PI) * amplitude;

        const zIndexA = Math.sin(t);
        const zIndexB = Math.sin(t + Math.PI);

        // Rung connecting them
        ctx.beginPath();
        ctx.moveTo(xA, y);
        ctx.lineTo(xB, y);
        ctx.strokeStyle = 'rgba(92, 155, 39, 0.12)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Node A (Botanical Emerald)
        const radiusA = 3.5 + (zIndexA + 1) * 2.5; // 3D depth scaling
        ctx.beginPath();
        ctx.arc(xA, y, radiusA, 0, Math.PI * 2);
        ctx.fillStyle = zIndexA > 0 ? '#5C9B27' : '#3E691A';
        ctx.fill();

        // Node B (Deep Navy)
        const radiusB = 3.5 + (zIndexB + 1) * 2.5;
        ctx.beginPath();
        ctx.arc(xB, y, radiusB, 0, Math.PI * 2);
        ctx.fillStyle = zIndexB > 0 ? '#061C33' : '#020C17';
        ctx.fill();
      }

      angle += speed;
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [hasError]);

  // Main Three.js WebGL Logic
  useEffect(() => {
    if (hasError || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;

    let renderer: THREE.WebGLRenderer | null = null;
    let reqId: number;

    try {
      const width = container.clientWidth || 300;
      const height = container.clientHeight || 300;

      // Scene
      const scene = new THREE.Scene();

      // Camera
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.z = 22;

      // Renderer setup
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Lights
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
      scene.add(ambientLight);

      const pointLight1 = new THREE.PointLight(0x5C9B27, 3, 50);
      pointLight1.position.set(10, 10, 10);
      scene.add(pointLight1);

      const pointLight2 = new THREE.PointLight(0x061C33, 3, 50);
      pointLight2.position.set(-10, -10, 10);
      scene.add(pointLight2);

      // Group
      const helixGroup = new THREE.Group();
      scene.add(helixGroup);

      const strandCount = 30;
      const helixRadius = 3.5;
      const helixHeight = 12;
      const speed = 0.006;

      const sphereGeom = new THREE.SphereGeometry(0.18, 16, 16);
      const emeraldMaterial = new THREE.MeshPhongMaterial({
        color: 0x5C9B27,
        emissive: 0x1A3D00,
        shininess: 60,
        specular: 0xffffff
      });
      const navyMaterial = new THREE.MeshPhongMaterial({
        color: 0x061C33,
        emissive: 0x010812,
        shininess: 60,
        specular: 0xffffff
      });

      const rungMaterial = new THREE.LineBasicMaterial({
        color: 0x5C9B27,
        transparent: true,
        opacity: 0.15
      });

      const rungs: THREE.Line[] = [];
      const spheresA: THREE.Mesh[] = [];
      const spheresB: THREE.Mesh[] = [];

      for (let i = 0; i < strandCount; i++) {
        const t = (i / strandCount) * Math.PI * 4;
        const y = (i / strandCount) * helixHeight - helixHeight / 2;

        const xA = Math.cos(t) * helixRadius;
        const zA = Math.sin(t) * helixRadius;
        const sphereA = new THREE.Mesh(sphereGeom, emeraldMaterial);
        sphereA.position.set(xA, y, zA);
        helixGroup.add(sphereA);
        spheresA.push(sphereA);

        const xB = Math.cos(t + Math.PI) * helixRadius;
        const zB = Math.sin(t + Math.PI) * helixRadius;
        const sphereB = new THREE.Mesh(sphereGeom, navyMaterial);
        sphereB.position.set(xB, y, zB);
        helixGroup.add(sphereB);
        spheresB.push(sphereB);

        const rungGeom = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(xA, y, zA),
          new THREE.Vector3(xB, y, zB)
        ]);
        const rung = new THREE.Line(rungGeom, rungMaterial);
        helixGroup.add(rung);
        rungs.push(rung);
      }

      helixGroup.rotation.x = 0.4;
      helixGroup.rotation.z = -0.25;

      let mouseX = 0;
      let mouseY = 0;
      const targetRotationX = { current: 0.4 };
      const targetRotationY = { current: 0 };

      const handleMouseMove = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        mouseX = (x / rect.width) * 2;
        mouseY = (y / rect.height) * 2;

        targetRotationY.current = mouseX * 0.6;
        targetRotationX.current = mouseY * 0.6 + 0.4;
      };
      window.addEventListener('mousemove', handleMouseMove);

      const handleResize = () => {
        if (!containerRef.current || !renderer) return;
        const w = containerRef.current.clientWidth || 300;
        const h = containerRef.current.clientHeight || 300;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();

      const animate = () => {
        reqId = requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();
        helixGroup.rotation.y += speed;
        helixGroup.rotation.y += (targetRotationY.current - (helixGroup.rotation.y % (Math.PI * 2))) * 0.05;
        helixGroup.rotation.x += (targetRotationX.current - helixGroup.rotation.x) * 0.05;

        for (let i = 0; i < strandCount; i++) {
          const t = (i / strandCount) * Math.PI * 4 + elapsedTime * 1.2;
          const waveScale = 1 + Math.sin(elapsedTime + i * 0.15) * 0.08;
          
          const xA = Math.cos(t) * helixRadius * waveScale;
          const zA = Math.sin(t) * helixRadius * waveScale;
          
          const xB = Math.cos(t + Math.PI) * helixRadius * waveScale;
          const zB = Math.sin(t + Math.PI) * helixRadius * waveScale;

          spheresA[i].position.x = xA;
          spheresA[i].position.z = zA;

          spheresB[i].position.x = xB;
          spheresB[i].position.z = zB;

          const pos = rungs[i].geometry.attributes.position as THREE.BufferAttribute;
          if (pos) {
            pos.setXYZ(0, xA, spheresA[i].position.y, zA);
            pos.setXYZ(1, xB, spheresB[i].position.y, zB);
            pos.needsUpdate = true;
          }
        }

        if (renderer) renderer.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(reqId);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        if (renderer) renderer.dispose();
      };
    } catch (err) {
      console.warn("WebGL Helix failed to load, switching to 2D canvas fallback:", err);
      setHasError(true);
    }
  }, [hasError]);

  return (
    <div ref={containerRef} className="w-full h-full min-h-[300px] flex items-center justify-center relative overflow-hidden bg-white rounded-2xl">
      <canvas ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing" />
    </div>
  );
};
export default DNAHelix;
