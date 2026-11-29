import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Terminal } from 'lucide-react';
import { profile } from '../data/profile';
import { ClipReveal } from './ClipReveal';

gsap.registerPlugin(ScrollTrigger);

const GENIE_VERTEX_SHADER = /* glsl */ `
  uniform float uProgress;
  uniform float uVelocity;

  varying vec2 vUv;
  varying float vPinch;
  varying float vProgress;

  void main() {
    vUv = uv;
    vProgress = uProgress;

    vec3 pos = position;
    float p = clamp(uProgress, 0.0, 1.0);

    // Bottom-to-top S-curve progression so lower vertices funnel inward first
    float rowPhase = clamp(p * 1.45 - uv.y * 0.45, 0.0, 1.0);
    float sCurve = smoothstep(0.0, 1.0, rowPhase);
    float neckProfile = smoothstep(0.0, 1.0, 1.0 - uv.y);
    float funnelStrength = clamp(
      mix(sCurve, sCurve * (0.55 + 0.45 * neckProfile), 0.65),
      0.0,
      1.0
    );

    // Pinch X inward toward center funnel without collapsing to zero
    float xScale = mix(1.0, 0.035, funnelStrength);
    pos.x *= xScale;

    // Liquid vertical suction + elastic mid-warp Y stretch toward bottom funnel
    float stretchWave = sin(p * 3.14159265) * 0.14;
    float bottomTarget = -0.18 * smoothstep(0.0, 0.55, p);
    float topTarget = -1.10 * smoothstep(0.18, 1.0, p);
    float verticalShift = mix(bottomTarget, topTarget, uv.y);
    pos.y = pos.y * (1.0 + stretchWave) + verticalShift;

    // Subtle wave inertia driven by scroll velocity
    float inertiaAmp = clamp(uVelocity, -1.0, 1.0) * 0.055;
    float wavePhase = uv.y * 4.5 - p * 6.0;
    pos.x += sin(wavePhase) * inertiaAmp * (0.35 + 0.65 * (1.0 - funnelStrength * 0.6));
    pos.z += cos(wavePhase) * abs(inertiaAmp) * 0.35 * (1.0 - p * 0.5);

    // Gentle perspective recess into the dock funnel
    pos.z -= funnelStrength * 0.18;

    vPinch = funnelStrength;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const GENIE_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;

  varying vec2 vUv;
  varying float vPinch;
  varying float vProgress;

  void main() {
    vec4 texColor = texture2D(uTexture, vUv);
    float edgeShade = 1.0 - vPinch * 0.18;
    float alpha = texColor.a * (1.0 - smoothstep(0.85, 1.0, vProgress));

    gl_FragColor = vec4(texColor.rgb * edgeShade, alpha);
  }
`;

const TONE_COLORS = {
  command: '#F4F4F5',
  muted: '#A1A1AA',
  crimson: '#EF4444',
  accent: '#D4D4D8',
  ok: '#F4F4F5',
};

function drawShowcaseTexture(canvas, data) {
  const width = 1600;
  const height = 1000;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Base dark charcoal surface
  ctx.fillStyle = '#121215';
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid lines
  ctx.strokeStyle = 'rgba(39, 39, 42, 0.45)';
  ctx.lineWidth = 1;
  for (let x = 200; x < width; x += 200) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Outer muted grey frame + top crimson rule
  ctx.strokeStyle = '#27272A';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, width - 2, height - 2);

  ctx.fillStyle = '#B91C1C';
  ctx.fillRect(0, 0, width, 4);

  // Top metadata header strip
  ctx.fillStyle = '#09090B';
  ctx.fillRect(2, 4, width - 4, 72);
  ctx.strokeStyle = '#27272A';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 76);
  ctx.lineTo(width, 76);
  ctx.stroke();

  // Crimson square badge + label
  ctx.fillStyle = '#B91C1C';
  ctx.fillRect(64, 33, 12, 12);

  ctx.fillStyle = '#F4F4F5';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText(data.badge, 92, 40);

  ctx.fillStyle = '#A1A1AA';
  ctx.textAlign = 'right';
  ctx.fillText(data.metrics[2]?.value ?? '', width - 64, 40);
  ctx.textAlign = 'left';

  // Main title & tagline
  ctx.fillStyle = '#F4F4F5';
  ctx.font = '600 84px "Space Grotesk", "Inter", sans-serif';
  ctx.textBaseline = 'top';
  ctx.fillText(data.title, 64, 132, width - 128);

  ctx.fillStyle = '#B91C1C';
  ctx.fillRect(64, 232, 64, 3);

  ctx.fillStyle = '#F4F4F5';
  ctx.font = '500 32px "Space Grotesk", "Inter", sans-serif';
  ctx.fillText(data.tagline, 64, 256, width - 128);

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '400 22px "Inter", sans-serif';
  ctx.fillText(data.subtitle, 64, 306, width - 128);

  // Embedded terminal frame
  const termX = 64;
  const termY = 380;
  const termW = width - 128;
  const termH = 420;

  ctx.fillStyle = '#09090B';
  ctx.fillRect(termX, termY, termW, termH);
  ctx.strokeStyle = '#27272A';
  ctx.lineWidth = 2;
  ctx.strokeRect(termX, termY, termW, termH);

  // Terminal header strip
  ctx.fillStyle = '#121215';
  ctx.fillRect(termX + 1, termY + 1, termW - 2, 46);
  ctx.strokeStyle = '#27272A';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(termX, termY + 47);
  ctx.lineTo(termX + termW, termY + 47);
  ctx.stroke();

  ctx.fillStyle = '#71717A';
  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText('TERMINAL // STAGED DIFF TRIAGE', termX + 28, termY + 24);

  ctx.fillStyle = '#B91C1C';
  ctx.textAlign = 'right';
  ctx.fillText('LOCAL MODE', termX + termW - 28, termY + 24);
  ctx.textAlign = 'left';

  // Terminal log lines
  ctx.font = '400 22px "JetBrains Mono", monospace';
  data.terminalLines.forEach((line, idx) => {
    const lineY = termY + 96 + idx * 62;
    const isCrimson = line.tone === 'crimson';

    ctx.fillStyle = isCrimson ? '#B91C1C' : '#71717A';
    ctx.fillText(line.prefix, termX + 28, lineY);

    ctx.fillStyle = TONE_COLORS[line.tone] ?? '#F4F4F5';
    ctx.fillText(line.text, termX + 64, lineY, termW - 96);
  });

  // Bottom metrics bar
  const footerY = 852;
  ctx.strokeStyle = '#27272A';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, footerY);
  ctx.lineTo(width, footerY);
  ctx.stroke();

  const colWidth = width / data.metrics.length;
  data.metrics.forEach((metric, idx) => {
    const cellX = idx * colWidth;
    if (idx > 0) {
      ctx.beginPath();
      ctx.moveTo(cellX, footerY);
      ctx.lineTo(cellX, height);
      ctx.stroke();
    }

    ctx.fillStyle = '#71717A';
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.textBaseline = 'top';
    ctx.fillText(metric.label, cellX + 48, footerY + 34, colWidth - 80);

    ctx.fillStyle = '#F4F4F5';
    ctx.font = '500 22px "JetBrains Mono", monospace';
    ctx.fillText(metric.value, cellX + 48, footerY + 66, colWidth - 80);
  });
}

export function FeaturedGenieSection() {
  const { featuredGenie } = profile;
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const progressReadoutRef = useRef(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    const canvasEl = canvasRef.current;
    if (!sectionEl || !stageEl || !canvasEl) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 3.0;

    // Offscreen 2D canvas texture for sharp zero-asset rendering
    const textureCanvas = document.createElement('canvas');
    drawShowcaseTexture(textureCanvas, featuredGenie);

    const texture = new THREE.CanvasTexture(textureCanvas);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;

    const uniforms = {
      uTexture: { value: texture },
      uProgress: { value: 0 },
      uVelocity: { value: 0 },
    };

    const geometry = new THREE.PlaneGeometry(1, 1, 64, 64);
    const material = new THREE.ShaderMaterial({
      vertexShader: GENIE_VERTEX_SHADER,
      fragmentShader: GENIE_FRAGMENT_SHADER,
      uniforms,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let isDisposed = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (isDisposed) return;
        drawShowcaseTexture(textureCanvas, featuredGenie);
        texture.needsUpdate = true;
      });
    }

    const updateSize = () => {
      if (!stageEl || isDisposed) return;
      const width = stageEl.clientWidth || window.innerWidth;
      const height = stageEl.clientHeight || window.innerHeight;
      const aspect = width / Math.max(height, 1);

      camera.aspect = aspect;
      camera.updateProjectionMatrix();

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);

      const fovRadians = (camera.fov * Math.PI) / 180;
      const viewHeight = 2 * Math.tan(fovRadians / 2) * camera.position.z;
      const viewWidth = viewHeight * aspect;

      const cardAspect = 1.6;
      const maxW = viewWidth * (width < 640 ? 0.9 : 0.72);
      const maxH = viewHeight * 0.56;

      let planeW = maxW;
      let planeH = planeW / cardAspect;
      if (planeH > maxH) {
        planeH = maxH;
        planeW = planeH * cardAspect;
      }

      mesh.scale.set(planeW, planeH, 1);
    };

    updateSize();
    window.addEventListener('resize', updateSize);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSize) : null;
    resizeObserver?.observe(stageEl);

    const scrollState = {
      targetProgress: 0,
      targetVelocity: 0,
    };

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          scrollState.targetProgress = self.progress;
          scrollState.targetVelocity = THREE.MathUtils.clamp(
            self.getVelocity() / 2000,
            -1,
            1
          );
          if (progressReadoutRef.current) {
            const pct = String(Math.round(self.progress * 100)).padStart(3, '0');
            progressReadoutRef.current.textContent = `WARP // ${pct}%`;
          }
        },
      });
    }, sectionRef);

    const renderFrame = () => {
      if (isDisposed) return;
      uniforms.uProgress.value = scrollState.targetProgress;
      uniforms.uVelocity.value += (scrollState.targetVelocity - uniforms.uVelocity.value) * 0.14;
      scrollState.targetVelocity *= 0.88;
      renderer.render(scene, camera);
    };

    gsap.ticker.add(renderFrame);

    return () => {
      isDisposed = true;
      gsap.ticker.remove(renderFrame);
      ctx.revert();
      window.removeEventListener('resize', updateSize);
      resizeObserver?.disconnect();
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, [featuredGenie]);

  return (
    <section
      id="featured-genie"
      ref={sectionRef}
      className="relative h-[145vh] border-b border-[#27272A] bg-[#09090B] md:h-[200vh]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden"
      >
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-20 md:px-10 md:pt-24">
          <ClipReveal>
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
                {featuredGenie.index} // {featuredGenie.label}
              </span>
              <span className="h-px flex-1 bg-[#27272A]" aria-hidden="true" />
              <span
                ref={progressReadoutRef}
                className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]"
              >
                WARP // 000%
              </span>
            </div>
          </ClipReveal>
        </div>

        {webglReady ? (
          <canvas
            ref={canvasRef}
            aria-label={`${featuredGenie.title} — ${featuredGenie.tagline}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
        ) : (
          <div className="relative z-10 mx-auto my-auto w-full max-w-4xl px-6">
            <article className="border border-[#27272A] bg-[#121215] p-8">
              <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
                <Terminal className="h-3.5 w-3.5 text-[#B91C1C]" />
                <span>{featuredGenie.badge}</span>
              </div>
              <h2 className="font-display text-4xl font-semibold text-[#F4F4F5]">
                {featuredGenie.title}
              </h2>
              <p className="mt-2 font-mono text-sm text-[#A1A1AA]">{featuredGenie.tagline}</p>
              <p className="mt-4 text-sm text-[#A1A1AA]">{featuredGenie.description}</p>
            </article>
          </div>
        )}

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-6 md:px-10 md:pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#27272A] bg-[#09090B]/90 pt-4 backdrop-blur-sm">
            <div>
              <h2 className="font-display text-lg font-medium tracking-tight text-[#F4F4F5]">
                {featuredGenie.title}{' '}
                <span className="font-mono text-xs font-normal text-[#A1A1AA]">
                  — {featuredGenie.tagline}
                </span>
              </h2>
              <p className="sr-only">{featuredGenie.description}</p>
            </div>

            <div className="flex items-center gap-6">
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-[#71717A] sm:inline">
                {featuredGenie.scrollHint}
              </span>
              <a
                href={featuredGenie.cta.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 border border-[#27272A] bg-[#121215] px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#F4F4F5] transition-colors hover:border-[#B91C1C]"
              >
                <span>{featuredGenie.cta.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#B91C1C]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { FeaturedGenieSection as FeaturedGenie };
export default FeaturedGenieSection;
