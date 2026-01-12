import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function ShaderAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    let renderer: THREE.WebGLRenderer;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let material: THREE.ShaderMaterial;
    let mesh: THREE.Mesh;
    let animationFrameId: number;

    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 1;

      renderer = new THREE.WebGLRenderer({ 
        alpha: true,
        antialias: true,
        failIfMajorPerformanceCaveat: false,
        powerPreference: "high-performance"
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      containerRef.current.appendChild(renderer.domElement);

      const geometry = new THREE.PlaneGeometry(2, 2);
      material = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec2 uResolution;
          varying vec2 vUv;

          void main() {
            vec2 uv = vUv * 2.0 - 1.0;
            uv.x *= uResolution.x / uResolution.y;

            float d = length(uv);
            vec3 color = vec3(0.05, 0.05, 0.1);
            
            float wave = sin(d * 4.0 - uTime * 0.5) * 0.5 + 0.5;
            color += vec3(0.0, 0.2, 0.3) * wave * 0.2;
            
            float glow = 0.02 / d;
            color += vec3(0.2, 0.1, 0.4) * glow;

            gl_FragColor = vec4(color, 1.0);
          }
        `,
        transparent: true,
      });

      mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const animate = (time: number) => {
        material.uniforms.uTime.value = time * 0.001;
        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(animate);
      };
      animate(0);

      const handleResize = () => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        renderer.setSize(width, height);
        material.uniforms.uResolution.value.set(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        cancelAnimationFrame(animationFrameId);
        if (containerRef.current && renderer.domElement) {
          containerRef.current.removeChild(renderer.domElement);
        }
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    } catch (error) {
      console.error("WebGL initialization failed:", error);
      setHasError(true);
      return () => {};
    }
  }, []);

  if (hasError) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 to-black -z-10" />
    );
  }

  return <div ref={containerRef} className="absolute inset-0 -z-10 pointer-events-none" />;
}
