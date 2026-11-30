import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function CodingBackground3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 15);

    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x6366f1, 1.3);
    keyLight.position.set(8, 10, 10);
    scene.add(keyLight);

    const pinkLight = new THREE.DirectionalLight(0xec4899, 1.2);
    pinkLight.position.set(-8, -6, 9);
    scene.add(pinkLight);

    // Floating Pastel Isometric Glass Cubes + Orbital Rings (Strictly Scroll/Cursor Driven)
    const clusterGroup = new THREE.Group();
    scene.add(clusterGroup);

    const cubeColors = [0x93c5fd, 0xf9a8d4, 0xc4b5fd, 0x6ee7b7, 0xfde68a];
    const items = [];
    const boxGeo = new THREE.BoxGeometry(1.15, 1.15, 1.15);
    const ringGeo = new THREE.TorusGeometry(0.95, 0.045, 16, 64);

    const positions = [
      [-6.8, 3.2, -3.5],
      [6.8, 2.8, -4.0],
      [-6.2, -3.0, -4.5],
      [6.5, -2.9, -3.2],
      [0.4, 4.1, -6.0],
      [-0.5, -4.0, -5.5],
    ];

    positions.forEach((pos, idx) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: cubeColors[idx % cubeColors.length],
        roughness: 0.25,
        metalness: 0.08,
        transmission: 0.25,
        transparent: true,
        opacity: 0.48,
      });

      const mesh = new THREE.Mesh(idx % 2 === 0 ? boxGeo : ringGeo, mat);
      mesh.position.set(...pos);
      mesh.rotation.set(0.5 + idx * 0.3, 0.6 + idx * 0.4, 0.2);
      mesh.userData = {
        baseX: pos[0],
        baseY: pos[1],
        speed: 0.7 + (idx % 3) * 0.35,
      };
      clusterGroup.add(mesh);
      items.push(mesh);
    });

    let targetScroll = 0;
    let smoothScroll = 0;
    let ptrX = 0;
    let ptrY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;
    let animId;

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = window.scrollY / maxScroll;
    };

    const onPointerMove = (e) => {
      ptrX = (e.clientX / window.innerWidth - 0.5) * 2;
      ptrY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.render(scene, camera);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const scrollDiff = Math.abs(targetScroll - smoothScroll);
      const ptrDiff = Math.abs(ptrX - smoothPtrX) + Math.abs(ptrY - smoothPtrY);

      if (scrollDiff < 0.00005 && ptrDiff < 0.0002) return;

      smoothScroll += (targetScroll - smoothScroll) * 0.12;
      smoothPtrX += (ptrX - smoothPtrX) * 0.1;
      smoothPtrY += (ptrY - smoothPtrY) * 0.1;

      items.forEach((m, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        m.rotation.x = 0.5 + smoothScroll * Math.PI * 2.5 * m.userData.speed + smoothPtrY * 0.45;
        m.rotation.y = 0.6 + smoothScroll * Math.PI * 2.5 * dir + smoothPtrX * 0.55;
        m.position.x = m.userData.baseX + smoothPtrX * 0.9 * dir;
        m.position.y = m.userData.baseY - smoothPtrY * 0.8 + Math.sin(smoothScroll * Math.PI * 2 + idx) * 0.75;
      });

      renderer.render(scene, camera);
    };

    renderer.render(scene, camera);
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen z-0 pointer-events-none"
    />
  );
}
