import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RefreshCw, Play, Pause, Compass, Building2 } from 'lucide-react';

export default function UrbanScene3D() {
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [cameraView, setCameraView] = useState('Rooftop Overview');
  const sceneItemsRef = useRef({});

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Scene setup ---
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight || 480;
    
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f1f5f9'); // Slate 100 background matches SaaS UI

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 45, 55);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Clear any existing canvas
    while (containerRef.current.firstChild) {
      containerRef.current.removeChild(containerRef.current.firstChild);
    }
    containerRef.current.appendChild(renderer.domElement);

    // --- Lights ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffaed, 1.2);
    sunLight.position.set(40, 60, 40);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 120;
    sunLight.shadow.camera.left = -35;
    sunLight.shadow.camera.right = 35;
    sunLight.shadow.camera.top = 35;
    sunLight.shadow.camera.bottom = -35;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xcfd8dc, 0.5);
    fillLight.position.set(-30, 25, -20);
    scene.add(fillLight);

    // --- Base Rooftop Building Slab ---
    const baseGroup = new THREE.Group();
    scene.add(baseGroup);

    // Main Rooftop Floor Slab
    const roofGeo = new THREE.BoxGeometry(60, 3, 60);
    const roofMat = new THREE.MeshLambertMaterial({ color: '#64748b' }); // Slate concrete rooftop
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.y = -1.5;
    roof.receiveShadow = true;
    baseGroup.add(roof);

    // Rooftop Parapet Perimeter Wall
    const wallMat = new THREE.MeshLambertMaterial({ color: '#475569' });
    const wallPositions = [
      { w: 60, h: 2, d: 1, x: 0, z: -29.5 },
      { w: 60, h: 2, d: 1, x: 0, z: 29.5 },
      { w: 1, h: 2, d: 58, x: -29.5, z: 0 },
      { w: 1, h: 2, d: 58, x: 29.5, z: 0 },
    ];
    wallPositions.forEach(p => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(p.w, p.h, p.d), wallMat);
      wall.position.set(p.x, 1, p.z);
      wall.castShadow = true;
      wall.receiveShadow = true;
      baseGroup.add(wall);
    });

    // --- 1. Rooftop Garden Beds ---
    const crops = [];
    const soilMat = new THREE.MeshLambertMaterial({ color: '#78350f' }); // Dark rich soil
    const plantMat = new THREE.MeshLambertMaterial({ color: '#10b981' }); // Emerald green crops
    const plantGeo = new THREE.ConeGeometry(0.5, 2.2, 6);

    const bedPositions = [
      { x: -16, z: 12, w: 20, d: 10 },
      { x: -16, z: -4, w: 20, d: 10 },
    ];

    bedPositions.forEach(p => {
      const bed = new THREE.Mesh(new THREE.BoxGeometry(p.w, 0.8, p.d), soilMat);
      bed.position.set(p.x, 0.4, p.z);
      bed.receiveShadow = true;
      baseGroup.add(bed);

      // Plant crops inside the beds
      for (let rx = p.x - p.w/2 + 2; rx <= p.x + p.w/2 - 2; rx += 3) {
        for (let rz = p.z - p.d/2 + 2; rz <= p.z + p.d/2 - 2; rz += 3) {
          const plant = new THREE.Mesh(plantGeo, plantMat);
          plant.position.set(rx, 1.6, rz);
          plant.castShadow = true;
          plant.userData = { origY: 1.6, phase: Math.random() * Math.PI * 2 };
          crops.push(plant);
          baseGroup.add(plant);
        }
      }
    });

    // --- 2. Vertical Farm Racks ---
    const rackGroup = new THREE.Group();
    rackGroup.position.set(16, 0, 10);
    baseGroup.add(rackGroup);

    const frameMat = new THREE.MeshLambertMaterial({ color: '#1e293b' });
    const shelfMat = new THREE.MeshLambertMaterial({ color: '#cbd5e1' });
    const lettuceMat = new THREE.MeshLambertMaterial({ color: '#84cc16' }); // Lime green hydroponic lettuce
    const lettuceGeo = new THREE.SphereGeometry(0.5, 8, 8);

    // 3 Vertical Racks
    for (let r = 0; r < 3; r++) {
      const singleRack = new THREE.Group();
      singleRack.position.set(r * 6 - 6, 0, 0);

      // 4 Vertical corner posts
      const postGeo = new THREE.BoxGeometry(0.3, 12, 0.3);
      const pos = [{x:-2,z:-1.5}, {x:2,z:-1.5}, {x:-2,z:1.5}, {x:2,z:1.5}];
      pos.forEach(c => {
        const post = new THREE.Mesh(postGeo, frameMat);
        post.position.set(c.x, 6, c.z);
        post.castShadow = true;
        singleRack.add(post);
      });

      // 4 Shelves with crops
      for (let s = 1; s <= 4; s++) {
        const shY = s * 2.5;
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.2, 3.2), shelfMat);
        shelf.position.y = shY;
        shelf.castShadow = true;
        singleRack.add(shelf);

        // Hydroponic greens on shelf
        for (let lx = -1.5; lx <= 1.5; lx += 1.5) {
          for (let lz = -1; lz <= 1; lz += 1) {
            const lettuce = new THREE.Mesh(lettuceGeo, lettuceMat);
            lettuce.position.set(lx, shY + 0.4, lz);
            lettuce.castShadow = true;
            singleRack.add(lettuce);
          }
        }
      }
      rackGroup.add(singleRack);
    }

    // --- 3. Hydroponic Pipes ---
    const hydroGroup = new THREE.Group();
    hydroGroup.position.set(0, 0, 22);
    baseGroup.add(hydroGroup);

    const pipeMat = new THREE.MeshLambertMaterial({ color: '#e2e8f0' }); // White PVC pipes
    const pipeGeo = new THREE.CylinderGeometry(0.6, 0.6, 22, 16);

    for (let p = 0; p < 3; p++) {
      const pipe = new THREE.Mesh(pipeGeo, pipeMat);
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(0, p * 2 + 1.5, p * 1.2 - 1.5); // Tiered cascade
      pipe.castShadow = true;
      hydroGroup.add(pipe);

      // Add small sprout pods along the pipes
      for (let px = -9; px <= 9; px += 2.5) {
        const pod = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1, 8), plantMat);
        pod.position.set(px, p * 2 + 2.1, p * 1.2 - 1.5);
        pod.castShadow = true;
        hydroGroup.add(pod);
      }
    }

    // --- 4. Greenhouse ---
    const greenhouseGroup = new THREE.Group();
    greenhouseGroup.position.set(15, 0, -14);
    baseGroup.add(greenhouseGroup);

    const ghBaseGeo = new THREE.BoxGeometry(18, 5, 14);
    const ghGlassMat = new THREE.MeshPhysicalMaterial({
      color: '#a5f3fc', // Cyan tinted glass
      transparent: true,
      opacity: 0.55,
      roughness: 0.1,
      metalness: 0.1,
      clearcoat: 1.0,
      transmission: 0.6,
    });
    const ghBase = new THREE.Mesh(ghBaseGeo, ghGlassMat);
    ghBase.position.y = 2.5;
    ghBase.castShadow = true;
    greenhouseGroup.add(ghBase);

    const ghRoofGeo = new THREE.ConeGeometry(10.8, 4, 4);
    const ghRoof = new THREE.Mesh(ghRoofGeo, ghGlassMat);
    ghRoof.position.y = 7;
    ghRoof.rotation.y = Math.PI / 4;
    greenhouseGroup.add(ghRoof);

    // Internal Greenhouse Planters
    const ghBed = new THREE.Mesh(new THREE.BoxGeometry(14, 0.8, 10), soilMat);
    ghBed.position.y = 0.5;
    greenhouseGroup.add(ghBed);

    // --- 5. Solar Panels ---
    const solarGroup = new THREE.Group();
    solarGroup.position.set(-20, 0, -22);
    baseGroup.add(solarGroup);

    const panelBaseMat = new THREE.MeshLambertMaterial({ color: '#334155' });
    const panelSurfaceMat = new THREE.MeshPhysicalMaterial({ color: '#0f172a', roughness: 0.2, metalness: 0.8 });

    for (let i = 0; i < 4; i++) {
      const pGroup = new THREE.Group();
      pGroup.position.set(i * 6, 0, 0);
      
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2, 0.8), panelBaseMat);
      stand.position.y = 1;
      stand.castShadow = true;
      pGroup.add(stand);

      const panel = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.2, 3), panelSurfaceMat);
      panel.position.set(0, 2.1, 0.5);
      panel.rotation.x = Math.PI / 6; // Angled towards the sun
      panel.castShadow = true;
      pGroup.add(panel);

      solarGroup.add(pGroup);
    }

    // --- 6. Water Tank ---
    const waterTankGroup = new THREE.Group();
    waterTankGroup.position.set(24, 0, -25);
    baseGroup.add(waterTankGroup);

    const tankMat = new THREE.MeshLambertMaterial({ color: '#cbd5e1' });
    const tankBody = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 12, 32), tankMat);
    tankBody.position.y = 6;
    tankBody.castShadow = true;
    waterTankGroup.add(tankBody);

    const tankRoofMat = new THREE.MeshLambertMaterial({ color: '#0ea5e9' }); // Cyan/Blue top
    const tankRoof = new THREE.Mesh(new THREE.ConeGeometry(3.8, 2, 32), tankRoofMat);
    tankRoof.position.y = 13;
    tankRoof.castShadow = true;
    waterTankGroup.add(tankRoof);

    // --- 7. Drone & Smart Sensor Animation ---
    const droneGroup = new THREE.Group();
    droneGroup.position.set(0, 15, 0);
    scene.add(droneGroup);

    const droneBodyMat = new THREE.MeshLambertMaterial({ color: '#ef4444' }); // Red drone body
    const dronePropMat = new THREE.MeshLambertMaterial({ color: '#1e293b' });

    const dBody = new THREE.Mesh(new THREE.SphereGeometry(0.9, 16, 16), droneBodyMat);
    dBody.castShadow = true;
    droneGroup.add(dBody);

    // 4 Arms & Propellers
    const props = [];
    const armGeo = new THREE.BoxGeometry(3.2, 0.2, 0.2);
    const dArm1 = new THREE.Mesh(armGeo, dronePropMat); dArm1.rotation.y = Math.PI/4;
    const dArm2 = new THREE.Mesh(armGeo, dronePropMat); dArm2.rotation.y = -Math.PI/4;
    droneGroup.add(dArm1); droneGroup.add(dArm2);

    const propOffsets = [
      { x: 1.3, z: 1.3 }, { x: -1.3, z: 1.3 },
      { x: 1.3, z: -1.3 }, { x: -1.3, z: -1.3 }
    ];

    propOffsets.forEach(off => {
      const propMesh = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 0.15), dronePropMat);
      propMesh.position.set(off.x, 0.2, off.z);
      props.push(propMesh);
      droneGroup.add(propMesh);
    });

    // Save references for animation loop & UI control
    sceneItemsRef.current = {
      camera,
      crops,
      droneGroup,
      props,
      baseGroup,
      droneAngle: 0,
      cropTime: 0
    };

    // --- Animation Loop ---
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const items = sceneItemsRef.current;
      if (!items) return;

      if (isPlaying) {
        // Rotate Drone Propellers
        items.props.forEach(p => {
          p.rotation.y += 0.45;
        });

        // Orbit Drone around the rooftop farm
        items.droneAngle += 0.007;
        items.droneGroup.position.x = Math.sin(items.droneAngle) * 20;
        items.droneGroup.position.z = Math.cos(items.droneAngle) * 16;
        items.droneGroup.position.y = 12 + Math.sin(items.droneAngle * 3) * 2; // Hover bobbing
        items.droneGroup.rotation.y = items.droneAngle + Math.PI / 2;

        // Subtle Crop Animation (simulating urban wind breeze)
        items.cropTime += 0.04;
        items.crops.forEach(c => {
          c.position.y = c.userData.origY + Math.sin(items.cropTime + c.userData.phase) * 0.06;
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle Window Resizing
    const handleResize = () => {
      if (!containerRef.current) return;
      const nw = containerRef.current.clientWidth;
      const nh = containerRef.current.clientHeight || 480;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [isPlaying]);

  // Handle Camera view switching
  const handleViewChange = (view) => {
    setCameraView(view);
    const { camera } = sceneItemsRef.current;
    if (!camera) return;

    if (view === 'Rooftop Overview') {
      camera.position.set(0, 45, 55);
      camera.lookAt(0, 0, 0);
    } else if (view === 'Vertical Farm Cam') {
      camera.position.set(16, 12, 35);
      camera.lookAt(16, 5, 10);
    } else if (view === 'Hydroponic View') {
      camera.position.set(-20, 15, 35);
      camera.lookAt(0, 3, 22);
    } else if (view === 'Solar & Tank') {
      camera.position.set(-35, 25, -5);
      camera.lookAt(-10, 5, -20);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm flex flex-col h-[560px]">
      {/* Viewport Header Controls */}
      <div className="px-6 py-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-teal-500/20 text-teal-400 rounded-xl border border-teal-500/30">
            <Building2 className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-base text-white tracking-tight">Interactive 3D Urban Rooftop Biome</h3>
            <p className="text-xs text-slate-400">Rendering vertical hydroponics, rooftop garden beds, solar arrays & automated drones</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Camera Presets */}
          <div className="bg-slate-800 p-1 rounded-xl flex items-center gap-1 border border-slate-700">
            {['Rooftop Overview', 'Vertical Farm Cam', 'Hydroponic View', 'Solar & Tank'].map((v) => (
              <button
                key={v}
                onClick={() => handleViewChange(v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  cameraView === v 
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {v}
              </button>
            ))}
          </div>

          {/* Pause/Play Toggle */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2 rounded-xl border transition-colors flex items-center gap-1 text-xs font-bold px-3 ${
              isPlaying 
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 hover:bg-amber-500/30' 
                : 'bg-teal-500/20 border-teal-500/40 text-teal-300 hover:bg-teal-500/30'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pause Simulation' : 'Start Simulation'}</span>
          </button>
        </div>
      </div>

      {/* Three.js Rendering Canvas Container */}
      <div ref={containerRef} className="flex-1 w-full bg-slate-100 relative overflow-hidden cursor-grab active:cursor-grabbing">
        <div className="absolute bottom-4 left-4 z-10 bg-slate-900/80 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-700/80 text-white shadow-lg pointer-events-none">
          <p className="text-xs font-bold text-teal-400 uppercase tracking-wider mb-1">City Asset Telemetry</p>
          <div className="flex items-center gap-4 text-[11px] text-slate-300 font-medium">
            <span>Rooftop Biome: <strong className="text-white">Active (3,600 sq.m)</strong></span>
            <span>•</span>
            <span>Drone Array: <strong className="text-white">Patrolling (Alt: 15m)</strong></span>
            <span>•</span>
            <span>Hydroponic Temp: <strong className="text-white">22.4°C</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
