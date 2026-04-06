"use client";
import { useEffect, useRef, useCallback } from "react";
import * as THREE from "three";
import { Timer } from "three";
import gsap from "gsap";
import { TOPICS, useSolar, type Topic } from "@/app/SolarContext";

export type HoveredPlanet = { topic: Topic; screenX: number; screenY: number } | null;

interface SolarCanvasProps {
  onHover?: (h: HoveredPlanet) => void;
  onPlanetClick?: (topic: Topic) => void;
}

// Fixed offsets so every planet appears consistently on the right portion of screen.
// CAM_OFFSET: camera sits left of and in-front of the planet (world-space, relative to planet).
// LOOK_SHIFT: camera looks slightly left of the planet → planet appears right of panel.
const CAM_OFFSET  = new THREE.Vector3(-5, 1.5, 8);
const LOOK_SHIFT  = new THREE.Vector3(-2.5, 0, 0);

function makeGlowSprite(hexColor: string, scale: number) {
  const size = 256;
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  const ctx = cv.getContext("2d")!;
  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, hexColor + "ff");
  grad.addColorStop(0.3, hexColor + "88");
  grad.addColorStop(1, hexColor + "00");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(cv);
  const mat = new THREE.SpriteMaterial({
    map: tex, transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.setScalar(scale);
  return sprite;
}

function makeParticleBurst(scene: THREE.Scene, position: THREE.Vector3, color: string): () => void {
  const count = 40;
  const particles: (THREE.Sprite & { _vel: THREE.Vector3; _life: number; _maxLife: number })[] = [];
  for (let i = 0; i < count; i++) {
    const sprite = makeGlowSprite(color, 0.3 + Math.random() * 0.5);
    sprite.position.copy(position);
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.acos(2 * Math.random() - 1);
    const speed = 0.8 + Math.random() * 2.4;
    const p = sprite as typeof particles[0];
    p._vel = new THREE.Vector3(
      Math.sin(phi) * Math.cos(theta) * speed,
      Math.sin(phi) * Math.sin(theta) * speed * 0.5,
      Math.cos(phi) * speed,
    );
    p._life = 0;
    p._maxLife = 0.8 + Math.random() * 0.8;
    scene.add(sprite);
    particles.push(p);
  }
  let running = true;
  const timer = new Timer();
  function tick() {
    if (!running) return;
    timer.update();
    const dt = timer.getDelta();
    let alive = 0;
    particles.forEach(p => {
      p._life += dt;
      const t = p._life / p._maxLife;
      if (t >= 1) { p.material.opacity = 0; return; }
      alive++;
      p.position.addScaledVector(p._vel, dt);
      p._vel.multiplyScalar(0.96);
      p.material.opacity = t < 0.3 ? t / 0.3 : 1 - (t - 0.3) / 0.7;
    });
    if (alive > 0) requestAnimationFrame(tick);
    else cleanup();
  }
  tick();
  function cleanup() { running = false; particles.forEach(p => scene.remove(p)); }
  return cleanup;
}

export default function SolarCanvas({ onHover, onPlanetClick }: SolarCanvasProps) {
  const { activeTopic, notifyCanvasReady, notifyBackComplete } = useSolar();

  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const sceneRef    = useRef<THREE.Scene | null>(null);
  const cameraRef   = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const clockRef    = useRef(new Timer());
  const planetsRef  = useRef<{
    group: THREE.Group; mesh: THREE.Mesh; topic: Topic;
    initAngle: number; frozenAngle: number | null; worldPos: THREE.Vector3;
  }[]>([]);
  const sunRef           = useRef<THREE.Mesh | null>(null);
  const sceneGroupRef    = useRef<THREE.Group | null>(null);
  const sceneGroupAngle  = useRef(0);
  const prevElapsed      = useRef(0);
  const camTargetRef     = useRef({ x: 0, y: 0 });
  const camCurrentRef    = useRef({ x: 0, y: 0 });
  const mouseRef         = useRef(new THREE.Vector2());
  const raycasterRef     = useRef(new THREE.Raycaster());
  const isAnimatingRef   = useRef(false);
  const activeSlugRef    = useRef<string | null>(null);
  const burstCleanupRef  = useRef<(() => void) | null>(null);
  const orbitMatRef      = useRef<THREE.LineBasicMaterial[]>([]);
  const orbitLineRef     = useRef<THREE.Line[]>([]);
  const onHoverRef       = useRef(onHover);
  const onPlanetClickRef = useRef(onPlanetClick);
  const notifyBackRef    = useRef(notifyBackComplete);
  useEffect(() => { onHoverRef.current = onHover; }, [onHover]);
  useEffect(() => { onPlanetClickRef.current = onPlanetClick; }, [onPlanetClick]);
  useEffect(() => { notifyBackRef.current = notifyBackComplete; }, [notifyBackComplete]);

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || rendererRef.current) return;

    const W = window.innerWidth, H = window.innerHeight;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 500);
    camera.position.set(0, 22, 52);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Starfield
    const starCount = 2800;
    const pos = new Float32Array(starCount * 3);
    const col = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);
      const r     = 80 + Math.random() * 140;
      pos[i*3]   = r * Math.sin(phi) * Math.cos(theta);
      pos[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i*3+2] = r * Math.cos(phi);
      const warm = Math.random() > 0.5;
      col[i*3]   = warm ? 0.9 + Math.random() * 0.1 : 0.7 + Math.random() * 0.15;
      col[i*3+1] = 0.85 + Math.random() * 0.1;
      col[i*3+2] = warm ? 0.7 + Math.random() * 0.15 : 0.9 + Math.random() * 0.1;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    starGeo.setAttribute("color",    new THREE.BufferAttribute(col, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
      size: 0.22, vertexColors: true, transparent: true, opacity: 0.9,
    })));

    const sceneGroup = new THREE.Group();
    sceneGroup.position.x = 10;
    scene.add(sceneGroup);
    sceneGroupRef.current = sceneGroup;

    // Sun
    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(2.2, 64, 64),
      new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff3c0"), transparent: true })
    );
    sun.add(makeGlowSprite("#fff4a0", 14));
    sun.add(makeGlowSprite("#ff8c30", 22));
    sceneGroup.add(sun);
    sunRef.current = sun;

    // Orbit rings
    TOPICS.forEach(({ orbit }) => {
      const pts = Array.from({ length: 129 }, (_, k) => {
        const a = (k / 128) * Math.PI * 2;
        return new THREE.Vector3(Math.cos(a) * orbit, 0, Math.sin(a) * orbit);
      });
      const mat = new THREE.LineBasicMaterial({
        color: 0x1a2a3a, transparent: true, opacity: 0.4, depthWrite: false,
      });
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat);
      orbitMatRef.current.push(mat);
      orbitLineRef.current.push(line);
      sceneGroup.add(line);
    });

    // Planets
    const initialAngles = TOPICS.map(() => Math.random() * Math.PI * 2);
    planetsRef.current = TOPICS.map((topic) => {
      const color = new THREE.Color(topic.color);
      const mat = new THREE.MeshStandardMaterial({
        color, emissive: color, emissiveIntensity: 0.6,
        roughness: 0.4, metalness: 0.1, transparent: true, opacity: 1,
      });
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(topic.size, 48, 48), mat);
      mesh.add(makeGlowSprite(topic.color, topic.size * 5));
      mesh.userData = { topic };

      if (topic.name === "Waves") {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(topic.size * 1.5, topic.size * 2.4, 64),
          new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.4 })
        );
        ring.rotation.x = Math.PI / 2.8;
        ring.userData.baseOpacity = 0.4;
        mesh.add(ring);
      }

      const idx = TOPICS.indexOf(topic);
      const group = new THREE.Group();
      group.rotation.y = initialAngles[idx];
      mesh.position.set(topic.orbit, 0, 0);
      group.add(mesh);
      sceneGroup.add(group);

      return { group, mesh, topic, initAngle: initialAngles[idx], frozenAngle: null, worldPos: new THREE.Vector3() };
    });

    sceneGroup.add(new THREE.PointLight(0xfff4d0, 4, 100));
    scene.add(new THREE.AmbientLight(0x223366, 2));

    notifyCanvasReady();
  }, [notifyCanvasReady]);

  const startLoop = useCallback(() => {
    let lastHovered: (typeof planetsRef.current)[0] | null = null;
    let firstFrame = true;

    function loop() {
      requestAnimationFrame(loop);
      clockRef.current.update();
      const t  = clockRef.current.getElapsed();
      const dt = firstFrame ? 0 : Math.min(t - prevElapsed.current, 0.05);
      firstFrame = false;
      prevElapsed.current = t;

      const scene    = sceneRef.current;
      const camera   = cameraRef.current;
      const renderer = rendererRef.current;
      if (!scene || !camera || !renderer) return;

      if (sunRef.current) sunRef.current.scale.setScalar(1 + Math.sin(t * 1.2) * 0.015);
      planetsRef.current.forEach(p => p.mesh.getWorldPosition(p.worldPos));

      if (!isAnimatingRef.current) {
        if (activeSlugRef.current === null) {
          // ── Orbit mode ────────────────────────────────────────────────────────
          planetsRef.current.forEach(p => {
            if (p.frozenAngle === null) p.group.rotation.y = p.initAngle + t * p.topic.speed;
            p.mesh.rotation.y += 0.003;
          });
          const cur = camCurrentRef.current;
          const tgt = camTargetRef.current;
          cur.x += (tgt.x - cur.x) * 0.04;
          cur.y += (tgt.y - cur.y) * 0.04;
          camera.position.x = cur.x;
          camera.position.y = 22 + cur.y;
          camera.lookAt(0, 0, 0);

          // SceneGroup slow rotation — accumulates dt so it pauses cleanly during animations
          if (sceneGroupRef.current) {
            sceneGroupAngle.current += dt * 0.004;
            sceneGroupRef.current.rotation.y = sceneGroupAngle.current;
          }
        } else {
          // ── Focused mode — planet on right side, subtle parallax ──────────────
          const focused = planetsRef.current.find(p => p.topic.slug === activeSlugRef.current);
          if (focused) {
            focused.mesh.rotation.y += 0.012;
            focused.mesh.rotation.z += 0.002;

            const cur = camCurrentRef.current;
            const tgt = camTargetRef.current;
            cur.x += (tgt.x - cur.x) * 0.03;
            cur.y += (tgt.y - cur.y) * 0.03;

            // Fixed camera position relative to planet (consistent for all orbits)
            const baseTarget = focused.worldPos.clone().add(CAM_OFFSET);
            baseTarget.x += cur.x * 0.2;
            baseTarget.y += cur.y * 0.15;
            camera.position.lerp(baseTarget, 0.015);

            // Look slightly left of planet → planet appears right of the panel
            const lookAt = focused.worldPos.clone().add(LOOK_SHIFT);
            camera.lookAt(lookAt);
          }
        }
      }

      // Raycasting only in orbit mode
      if (activeSlugRef.current === null) {
        raycasterRef.current.setFromCamera(mouseRef.current, camera);
        const hits = raycasterRef.current.intersectObjects(planetsRef.current.map(p => p.mesh));
        if (hits.length > 0) {
          const found = planetsRef.current.find(p => p.mesh === hits[0].object);
          if (found && found !== lastHovered) {
            lastHovered = found;
            const proj = found.worldPos.clone().project(camera);
            onHoverRef.current?.({
              topic: found.topic,
              screenX: (proj.x *  0.5 + 0.5) * window.innerWidth,
              screenY: (proj.y * -0.5 + 0.5) * window.innerHeight,
            });
          }
        } else if (lastHovered) {
          lastHovered = null;
          onHoverRef.current?.(null);
        }
      }

      renderer.render(scene, camera);
    }
    loop();
  }, []);

  // Animate on activeTopic change
  useEffect(() => {
    const run = () => {
      const camera = cameraRef.current;
      const scene  = sceneRef.current;

      if (!activeTopic) {
        // ── Going BACK to solar system ─────────────────────────────────────────
        const prevSlug = activeSlugRef.current;
        // CRITICAL: if there was no previous topic (initial render fires this
        // effect with activeTopic=null), do nothing — avoid spurious zoom-out
        // that calls notifyBackComplete and turns heroVisible back on.
        if (prevSlug === null) return;

        if (burstCleanupRef.current) { burstCleanupRef.current(); burstCleanupRef.current = null; }
        activeSlugRef.current  = null;
        isAnimatingRef.current = true;

        planetsRef.current.forEach(p => {
          if (p.frozenAngle === null) p.frozenAngle = p.group.rotation.y;
        });

        if (camera) {
          // Smoothly interpolate lookAt from focused planet toward scene center
          const prevPlanet = planetsRef.current.find(p => p.topic.slug === prevSlug);
          const startLook = prevPlanet
            ? prevPlanet.worldPos.clone().add(LOOK_SHIFT)
            : new THREE.Vector3(0, 0, 0);
          const lookProxy = { x: startLook.x, y: startLook.y, z: startLook.z };
          gsap.to(lookProxy, { x: 0, y: 0, z: 0, duration: 1.1, ease: "power2.inOut" });

          gsap.to(camera.position, {
            x: 0, y: 22, z: 52,
            duration: 1.1, ease: "power2.inOut",
            onUpdate: () => camera.lookAt(lookProxy.x, lookProxy.y, lookProxy.z),
            onComplete: () => {
              isAnimatingRef.current = false;
              camTargetRef.current  = { x: 0, y: 0 };
              camCurrentRef.current = { x: 0, y: 0 };

              // Correct initAngle so planets resume orbiting from frozen positions
              const elapsed = clockRef.current.getElapsed();
              planetsRef.current.forEach(p => {
                if (p.frozenAngle !== null) {
                  p.initAngle   = p.frozenAngle - elapsed * p.topic.speed;
                  p.frozenAngle = null;
                }
              });

              // Fade everything back in
              planetsRef.current.forEach(p => {
                gsap.to(p.mesh.material as THREE.MeshStandardMaterial, { opacity: 1, duration: 0.6 });
                p.mesh.children.forEach(child => {
                  if ((child as any).material)
                    gsap.to((child as any).material, { opacity: (child.userData.baseOpacity as number) ?? 1, duration: 0.6 });
                });
              });
              if (sunRef.current) {
                gsap.to(sunRef.current.material as THREE.MeshBasicMaterial, { opacity: 1, duration: 0.6 });
                sunRef.current.children.forEach(child => {
                  if ((child as THREE.Sprite).isSprite)
                    gsap.to((child as THREE.Sprite).material, { opacity: 1, duration: 0.6 });
                });
              }
              orbitLineRef.current.forEach(line => { line.visible = true; });
              orbitMatRef.current.forEach(m => gsap.to(m, { opacity: 0.4, duration: 0.6 }));

              notifyBackRef.current?.();
            },
          });
        }

      } else {
        // ── Zooming INTO a planet (or switching from another topic) ───────────
        if (activeSlugRef.current === activeTopic.slug) return;

        const prevSlug = activeSlugRef.current;

        // When switching from another zoomed topic: reset first
        if (prevSlug !== null && camera) {
          gsap.killTweensOf(camera.position);
          if (burstCleanupRef.current) { burstCleanupRef.current(); burstCleanupRef.current = null; }
          planetsRef.current.forEach(p => {
            gsap.killTweensOf(p.mesh.material);
            const mat = p.mesh.material as THREE.MeshStandardMaterial;
            mat.opacity = 1;
            p.mesh.children.forEach(child => {
              if ((child as any).material) {
                gsap.killTweensOf((child as any).material);
                (child as any).material.opacity = child.userData.baseOpacity ?? 1;
              }
            });
          });
          if (sunRef.current) {
            gsap.killTweensOf(sunRef.current.material);
            (sunRef.current.material as THREE.MeshBasicMaterial).opacity = 1;
            sunRef.current.children.forEach(child => {
              if ((child as THREE.Sprite).isSprite) {
                gsap.killTweensOf((child as THREE.Sprite).material);
                (child as THREE.Sprite).material.opacity = 1;
              }
            });
          }
        }

        activeSlugRef.current = activeTopic.slug;

        const planet = planetsRef.current.find(p => p.topic.slug === activeTopic.slug);
        if (!planet || !camera) return;

        isAnimatingRef.current = true;
        // Freeze ALL planets so they all resume from exact positions when returning
        planetsRef.current.forEach(p => {
          if (p.frozenAngle === null) p.frozenAngle = p.group.rotation.y;
        });
        planet.mesh.getWorldPosition(planet.worldPos);
        const planetPos = planet.worldPos.clone();

        orbitLineRef.current.forEach(line => { line.visible = false; });

        // Fade out non-target elements
        planetsRef.current.forEach(p => {
          if (p.topic.slug === activeTopic.slug) return;
          gsap.to(p.mesh.material as THREE.MeshStandardMaterial, { opacity: 0, duration: 0.5 });
          p.mesh.children.forEach(child => {
            if ((child as any).material)
              gsap.to((child as any).material, { opacity: 0, duration: 0.5 });
          });
        });
        if (sunRef.current) {
          gsap.to(sunRef.current.material as THREE.MeshBasicMaterial, { opacity: 0, duration: 0.5 });
          sunRef.current.children.forEach(child => {
            if ((child as THREE.Sprite).isSprite)
              gsap.to((child as THREE.Sprite).material, { opacity: 0, duration: 0.4 });
          });
        }

        // Camera target: fixed offset → planet always appears on right of left panel
        const zoomTarget = planetPos.clone().add(CAM_OFFSET);
        const lookAt     = planetPos.clone().add(LOOK_SHIFT);

        // Smoothly interpolate lookAt from scene center toward the planet
        const lookProxy = { x: 0, y: 0, z: 0 };
        gsap.to(lookProxy, { x: lookAt.x, y: lookAt.y, z: lookAt.z, duration: 1.3, ease: "power2.inOut" });

        gsap.to(camera.position, {
          x: zoomTarget.x, y: zoomTarget.y, z: zoomTarget.z,
          duration: 1.3, ease: "power2.inOut",
          onUpdate: () => camera.lookAt(lookProxy.x, lookProxy.y, lookProxy.z),
          onComplete: () => {
            if (scene) {
              if (burstCleanupRef.current) burstCleanupRef.current();
              burstCleanupRef.current = makeParticleBurst(scene, planetPos.clone(), activeTopic.color);
            }
            isAnimatingRef.current = false;
          },
        });
      }
    };

    const id = setTimeout(run, 50);
    return () => clearTimeout(id);
  }, [activeTopic]);

  // Planet click — orbit mode only
  useEffect(() => {
    const handleClick = () => {
      if (activeSlugRef.current !== null || isAnimatingRef.current) return;
      const camera = cameraRef.current;
      if (!camera) return;
      raycasterRef.current.setFromCamera(mouseRef.current, camera);
      const hits = raycasterRef.current.intersectObjects(planetsRef.current.map(p => p.mesh));
      if (!hits.length) return;
      const planet = planetsRef.current.find(p => p.mesh === hits[0].object);
      if (planet) onPlanetClickRef.current?.(planet.topic);
    };
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  // Mouse tracking
  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      mouseRef.current.x =  (e.clientX / window.innerWidth)  * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
      camTargetRef.current.x =  (e.clientX / window.innerWidth  - 0.5) * 6;
      camTargetRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 4;
    };
    window.addEventListener("mousemove", onMouse);
    return () => window.removeEventListener("mousemove", onMouse);
  }, []);

  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      rendererRef.current?.setSize(w, h);
      if (cameraRef.current) {
        cameraRef.current.aspect = w / h;
        cameraRef.current.updateProjectionMatrix();
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    init();
    startLoop();
  }, [init, startLoop]);

  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, pointerEvents: "none" }} />;
}
