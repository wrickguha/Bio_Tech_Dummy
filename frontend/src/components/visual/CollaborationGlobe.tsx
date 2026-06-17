import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface CityHub {
  name: string;
  lat: number;
  lon: number;
  project: string;
  partners: string;
  publications: number;
}

const hubs: CityHub[] = [
  { name: 'Boston (Home Lab)', lat: 42.3601, lon: -71.0589, project: 'Directorate & CRISPR Center', partners: 'Broad Institute & MIT', publications: 96 },
  { name: 'San Francisco', lat: 37.7749, lon: -122.4194, project: 'LNP Engineering Lab', partners: 'UC San Francisco', publications: 24 },
  { name: 'Heidelberg', lat: 49.3988, lon: 8.6724, project: 'RNA Splicing Informatics', partners: 'EMBL Heidelberg', publications: 18 },
  { name: 'Kyoto', lat: 35.0116, lon: 135.7681, project: 'Cas Structural Studies', partners: 'Kyoto University', publications: 32 },
  { name: 'Bengaluru', lat: 12.9716, lon: 77.5946, project: 'Hemoglobinopathy Trials', partners: 'NCBS & AIIMS', publications: 15 }
];

export const CollaborationGlobe: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedHub, setSelectedHub] = useState<CityHub | null>(null);
  const [hasError, setHasError] = useState(false);

  // Fallback 2D Canvas Interactive Globe
  useEffect(() => {
    if (!hasError || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = canvas.width = containerRef.current.clientWidth || 500;
    let height = canvas.height = 350;

    let angle = 0;
    const globeRadius = 90;

    const handleResize = () => {
      if (!containerRef.current) return;
      width = canvas.width = containerRef.current.clientWidth || 500;
      height = canvas.height = 350;
    };
    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Draw Globe Outer Circle
      ctx.beginPath();
      ctx.arc(centerX, centerY, globeRadius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.2)';
      ctx.lineWidth = 2;
      ctx.fillStyle = 'rgba(3, 27, 52, 0.3)';
      ctx.fill();
      ctx.stroke();

      // Draw grid meridians (Longitude lines rotating)
      for (let offset = -Math.PI; offset < Math.PI; offset += Math.PI / 4) {
        const theta = offset + angle;
        const widthFactor = Math.sin(theta);
        if (widthFactor > 0) {
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, globeRadius * widthFactor, globeRadius, 0, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(0, 229, 255, 0.05)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Draw latitude lines
      for (let latOffset = -3; latOffset <= 3; latOffset++) {
        const r = globeRadius * Math.cos((latOffset / 4) * (Math.PI / 2));
        const y = centerY + globeRadius * Math.sin((latOffset / 4) * (Math.PI / 2));
        ctx.beginPath();
        ctx.ellipse(centerX, y, r, r * 0.15, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.05)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Render flat projections of hubs
      const plottedHubs = hubs.map(hub => {
        // Simple mock rotating orthographic coordinates
        const phi = (hub.lon * Math.PI) / 180 + angle;
        const x = centerX + globeRadius * Math.cos((hub.lat * Math.PI) / 180) * Math.sin(phi);
        const y = centerY - globeRadius * Math.sin((hub.lat * Math.PI) / 180);
        const visible = Math.cos(phi) > 0; // facing camera side

        return { hub, x, y, visible };
      });

      // Draw connections (bezier arcs) from Boston
      const boston = plottedHubs[0];
      plottedHubs.slice(1).forEach(target => {
        if (boston.visible && target.visible) {
          ctx.beginPath();
          ctx.moveTo(boston.x, boston.y);
          // Curve upwards for 3D appearance
          const mx = (boston.x + target.x) / 2;
          const my = Math.min(boston.y, target.y) - 20;
          ctx.quadraticCurveTo(mx, my, target.x, target.y);
          ctx.strokeStyle = 'rgba(0, 255, 198, 0.4)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([2, 4]); // Dashed curves
          ctx.stroke();
          ctx.setLineDash([]); // Reset
        }
      });

      // Draw Nodes
      plottedHubs.forEach(item => {
        if (!item.visible) return;

        const isBoston = item.hub.name.includes('Boston');
        const radius = isBoston ? 6 : 4;

        ctx.beginPath();
        ctx.arc(item.x, item.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isBoston ? '#00FFC6' : '#00E5FF';
        ctx.shadowColor = isBoston ? '#00FFC6' : '#00E5FF';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label on hover
        if (selectedHub && selectedHub.name === item.hub.name) {
          ctx.font = 'bold 9px monospace';
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(item.hub.name.split(' ')[0], item.x + 8, item.y + 3);
        }
      });

      angle += 0.003;
      animId = requestAnimationFrame(draw);
    };

    draw();

    // Mouse check
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      const centerX = width / 2;
      const centerY = height / 2;

      let found: CityHub | null = null;
      hubs.forEach(hub => {
        const phi = (hub.lon * Math.PI) / 180 + angle;
        const hx = centerX + globeRadius * Math.cos((hub.lat * Math.PI) / 180) * Math.sin(phi);
        const hy = centerY - globeRadius * Math.sin((hub.lat * Math.PI) / 180);
        const visible = Math.cos(phi) > 0;

        if (visible && Math.hypot(mx - hx, my - hy) < 12) {
          found = hub;
        }
      });

      if (found) {
        setSelectedHub(found);
        document.body.style.cursor = 'pointer';
      } else {
        document.body.style.cursor = 'default';
      }
    };
    canvas.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, [hasError, selectedHub]);

  // Main WebGL Three.js implementation
  useEffect(() => {
    if (hasError || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;

    let renderer: THREE.WebGLRenderer | null = null;
    let reqId: number;

    try {
      // Scene
      const scene = new THREE.Scene();

      // Camera
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.z = 18;

      // Renderer setup
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Lights
      const ambientLight = new THREE.AmbientLight(0x021124, 2);
      scene.add(ambientLight);

      const dirLight = new THREE.DirectionalLight(0x00E5FF, 2.5);
      dirLight.position.set(5, 10, 7);
      scene.add(dirLight);

      const pointLight = new THREE.PointLight(0x00FFC6, 2, 20);
      pointLight.position.set(-5, -5, -5);
      scene.add(pointLight);

      // Globe Group
      const globeGroup = new THREE.Group();
      scene.add(globeGroup);

      // Globe wireframe
      const globeRadius = 5;
      const sphereGeom = new THREE.SphereGeometry(globeRadius, 32, 32);
      const sphereMat = new THREE.MeshPhongMaterial({
        color: 0x031B34,
        transparent: true,
        opacity: 0.15,
        wireframe: true,
        wireframeLinewidth: 0.5
      });
      const globeSphere = new THREE.Mesh(sphereGeom, sphereMat);
      globeGroup.add(globeSphere);

      // Inner sphere
      const innerGeom = new THREE.SphereGeometry(globeRadius - 0.05, 32, 32);
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0x01162B,
        transparent: true,
        opacity: 0.6
      });
      const innerSphere = new THREE.Mesh(innerGeom, innerMat);
      globeGroup.add(innerSphere);

      // Particle dots
      const dotsCount = 800;
      const dotGeom = new THREE.BufferGeometry();
      const dotPositions = new Float32Array(dotsCount * 3);

      for (let i = 0; i < dotsCount; i++) {
        const phi = Math.acos(-1 + (2 * i) / dotsCount);
        const theta = Math.sqrt(dotsCount * Math.PI) * phi;
        
        const x = globeRadius * Math.sin(phi) * Math.cos(theta);
        const y = globeRadius * Math.sin(phi) * Math.sin(theta);
        const z = globeRadius * Math.cos(phi);

        dotPositions[i * 3] = x;
        dotPositions[i * 3 + 1] = y;
        dotPositions[i * 3 + 2] = z;
      }

      dotGeom.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));
      const dotMat = new THREE.PointsMaterial({
        color: 0x00E5FF,
        size: 0.06,
        transparent: true,
        opacity: 0.5
      });
      const dotPoints = new THREE.Points(dotGeom, dotMat);
      globeGroup.add(dotPoints);

      // Helper
      const convertCoords = (lat: number, lon: number): THREE.Vector3 => {
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = (lon + 180) * (Math.PI / 180);

        return new THREE.Vector3(
          -(globeRadius * Math.sin(phi) * Math.sin(theta)),
          globeRadius * Math.cos(phi),
          globeRadius * Math.sin(phi) * Math.cos(theta)
        );
      };

      // City nodes
      const hubObjects: { mesh: THREE.Mesh; hub: CityHub }[] = [];
      const nodeGeom = new THREE.SphereGeometry(0.12, 16, 16);
      const primaryNodeMat = new THREE.MeshBasicMaterial({ color: 0x00FFC6 });
      const partnerNodeMat = new THREE.MeshBasicMaterial({ color: 0x00E5FF });

      hubs.forEach(hub => {
        const pos = convertCoords(hub.lat, hub.lon);
        const isHome = hub.name.includes('Boston');
        const mesh = new THREE.Mesh(nodeGeom, isHome ? primaryNodeMat : partnerNodeMat);
        mesh.position.copy(pos);
        globeGroup.add(mesh);

        hubObjects.push({ mesh, hub });

        const ringGeom = new THREE.RingGeometry(0.18, 0.22, 16);
        const ringMat = new THREE.MeshBasicMaterial({
          color: isHome ? 0x00FFC6 : 0x00E5FF,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.7
        });
        const ring = new THREE.Mesh(ringGeom, ringMat);
        ring.position.copy(pos);
        ring.lookAt(new THREE.Vector3(0, 0, 0));
        globeGroup.add(ring);
      });

      // Connections
      const bostonPos = convertCoords(hubs[0].lat, hubs[0].lon);
      const connections: { line: THREE.Line; progress: number; speed: number }[] = [];

      for (let i = 1; i < hubs.length; i++) {
        const targetPos = convertCoords(hubs[i].lat, hubs[i].lon);
        const midPoint = new THREE.Vector3().addVectors(bostonPos, targetPos).multiplyScalar(0.5);
        const distance = bostonPos.distanceTo(targetPos);
        midPoint.normalize().multiplyScalar(globeRadius + distance * 0.25);

        const curve = new THREE.QuadraticBezierCurve3(bostonPos, midPoint, targetPos);
        const curvePoints = curve.getPoints(30);

        const pathGeom = new THREE.BufferGeometry().setFromPoints(curvePoints);
        const pathMat = new THREE.LineBasicMaterial({
          color: 0x00FFC6,
          transparent: true,
          opacity: 0.4
        });
        const pathLine = new THREE.Line(pathGeom, pathMat);
        globeGroup.add(pathLine);

        const runnerGeom = new THREE.SphereGeometry(0.06, 8, 8);
        const runnerMat = new THREE.MeshBasicMaterial({ color: 0x00FFC6 });
        const runner = new THREE.Mesh(runnerGeom, runnerMat);
        globeGroup.add(runner);

        connections.push({
          line: runner as any,
          progress: Math.random(),
          speed: 0.005 + Math.random() * 0.005
        });

        (connections[connections.length - 1] as any).curve = curve;
        (connections[connections.length - 1] as any).runner = runner;
      }

      let isMouseDown = false;
      let previousMousePosition = { x: 0, y: 0 };

      const handleMouseDown = () => {
        isMouseDown = true;
      };

      const handleMouseMove = (e: MouseEvent) => {
        const deltaMove = {
          x: e.clientX - previousMousePosition.x,
          y: e.clientY - previousMousePosition.y
        };

        if (isMouseDown) {
          globeGroup.rotation.y += deltaMove.x * 0.005;
          globeGroup.rotation.x += deltaMove.y * 0.005;
        }

        previousMousePosition = { x: e.clientX, y: e.clientY };

        const rect = canvas.getBoundingClientRect();
        const mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(new THREE.Vector2(mouseX, mouseY), camera);

        const intersects = raycaster.intersectObjects(hubObjects.map(h => h.mesh));
        if (intersects.length > 0) {
          const hitMesh = intersects[0].object;
          const matchingHub = hubObjects.find(h => h.mesh === hitMesh);
          if (matchingHub) {
            setSelectedHub(matchingHub.hub);
            document.body.style.cursor = 'pointer';
          }
        } else {
          document.body.style.cursor = 'default';
        }
      };

      const handleMouseUp = () => {
        isMouseDown = false;
      };

      canvas.addEventListener('mousedown', handleMouseDown);
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);

      globeGroup.rotation.y = 2.5;
      globeGroup.rotation.x = 0.3;

      const handleResize = () => {
        if (!containerRef.current || !renderer) return;
        const w = containerRef.current.clientWidth || 600;
        const h = containerRef.current.clientHeight || 500;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      const animate = () => {
        reqId = requestAnimationFrame(animate);

        if (!isMouseDown) {
          globeGroup.rotation.y += 0.0012;
        }

        connections.forEach((conn: any) => {
          conn.progress += conn.speed;
          if (conn.progress > 1) conn.progress = 0;
          const point = conn.curve.getPointAt(conn.progress);
          conn.runner.position.copy(point);
        });

        globeGroup.children.forEach(child => {
          if (child instanceof THREE.Mesh && child.geometry instanceof THREE.RingGeometry) {
            const scale = 1 + Math.sin(Date.now() * 0.004) * 0.15;
            child.scale.set(scale, scale, 1);
          }
        });

        if (renderer) renderer.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(reqId);
        canvas.removeEventListener('mousedown', handleMouseDown);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
        window.removeEventListener('resize', handleResize);
        if (renderer) renderer.dispose();
      };
    } catch (err) {
      console.warn("WebGL Globe failed to load, switching to 2D canvas fallback:", err);
      setHasError(true);
    }
  }, [hasError]);

  return (
    <div ref={containerRef} className="w-full h-full min-h-[400px] flex flex-col md:flex-row items-center justify-between relative glass-panel rounded-3xl p-6 overflow-hidden">
      <div className="absolute inset-0 grid-mesh opacity-20 pointer-events-none" />
      
      {/* Globe Display */}
      <div className="w-full md:w-3/5 h-[350px] md:h-[450px] relative">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute bottom-4 left-4 z-10 text-xs text-cyan-electric/80 font-mono flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-teal-neon rounded-full animate-ping" />
          {hasError ? 'Pulsing active nodes synced' : 'Drag Globe to Rotate • Hover Nodes to Query'}
        </div>
      </div>

      {/* Info Panel */}
      <div className="w-full md:w-2/5 p-4 z-10">
        <div className="glass-panel border-cyan-electric/10 rounded-2xl p-5 bg-space-dark/80 backdrop-blur-md relative overflow-hidden min-h-[220px] flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-teal-neon/10 to-transparent rounded-full filter blur-xl" />
          
          {selectedHub ? (
            <div>
              <div className="text-xs text-teal-neon font-mono uppercase tracking-wider mb-1">Collaboration Hub</div>
              <h4 className="text-2xl font-bold font-space text-white mb-3">{selectedHub.name}</h4>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span className="text-gray-400">Research Focus:</span>
                  <span className="text-cyan-electric font-medium text-right max-w-[180px]">{selectedHub.project}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span className="text-gray-400">Key Partners:</span>
                  <span className="text-white text-right max-w-[180px]">{selectedHub.partners}</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-gray-400">Shared Publications:</span>
                  <span className="text-teal-neon font-mono font-bold">{selectedHub.publications} papers</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-center items-center h-full min-h-[180px] text-center">
              <div className="w-12 h-12 rounded-full bg-cyan-electric/10 flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-cyan-electric animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2m-4-3h1.286a2 2 0 00.707-.129l.857-.343a1 1 0 01.378-.073H18M3 12a9 9 0 1118 0 9 9 0 01-18 0z" />
                </svg>
              </div>
              <h4 className="font-space font-semibold text-lg text-white mb-1">Global Research Network</h4>
              <p className="text-sm text-gray-400 max-w-xs">
                Our lab coordinates clinical trials and computational research projects with institutions in North America, Europe, and Asia.
              </p>
            </div>
          )}

          <div className="mt-4 pt-3 border-t border-cyan-electric/10 flex justify-between items-center text-xs font-mono">
            <span className="text-gray-500">Active Nodes: 5</span>
            <span className="text-cyan-electric">Network Sync: 100%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CollaborationGlobe;
