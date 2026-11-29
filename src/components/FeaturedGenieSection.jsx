import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Terminal } from 'lucide-react';
import { profile } from '../data/profile';
import { ClipReveal } from './ClipReveal';
import { CrimsonXMark } from './CrimsonMark';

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
  uniform float uVelocity;

  varying vec2 vUv;
  varying float vPinch;
  varying float vProgress;

  void main() {
    float vel = clamp(abs(uVelocity), 0.0, 1.0);
    float glitchGate = smoothstep(0.05, 0.35, vel);

    // Razor-thin horizontal static/glitch tear lines driven by scroll velocity
    float bandId = floor(vUv.y * 140.0);
    float sliceSeed = fract(sin(bandId * 127.1 + floor(vProgress * 72.0) * 311.7) * 43758.5453);
    float tearMask = step(0.935, sliceSeed) * glitchGate;
    float dir = uVelocity >= 0.0 ? 1.0 : -1.0;
    float tearShift = tearMask * (0.018 + (sliceSeed - 0.935) * 0.35) * dir;

    vec2 baseUv = vec2(clamp(vUv.x + tearShift, 0.0, 1.0), vUv.y);

    // Horizontal chromatic aberration (crimson / ivory RGB split) during fast scroll
    float splitOffset = vel * 0.016 * (1.0 + tearMask * 2.2);
    vec2 uvR = vec2(clamp(baseUv.x + splitOffset, 0.0, 1.0), baseUv.y);
    vec2 uvB = vec2(clamp(baseUv.x - splitOffset, 0.0, 1.0), baseUv.y);

    vec4 sampleCenter = texture2D(uTexture, baseUv);
    float r = texture2D(uTexture, uvR).r;
    float g = sampleCenter.g;
    float b = texture2D(uTexture, uvB).b;

    vec3 rgbSplit = vec3(r + splitOffset * 4.0 * tearMask, g, b);
    vec3 color = mix(sampleCenter.rgb, rgbSplit, smoothstep(0.02, 0.25, vel));

    // Brief blood-ember static flash along torn scanlines
    color = mix(color, vec3(0.95, 0.12, 0.26), tearMask * 0.32);

    // Dark crimson Balemoon edge vignette closing inward as uProgress increases
    vec2 edgeDist = min(vUv, 1.0 - vUv);
    float edgeMask = 1.0 - smoothstep(0.0, 0.24, min(edgeDist.x, edgeDist.y));
    float progressVignette = smoothstep(0.04, 0.82, vProgress);
    vec3 balemoonEdge = vec3(0.32, 0.02, 0.07);
    color = mix(color, balemoonEdge, edgeMask * progressVignette * 0.65);

    float edgeShade = 1.0 - vPinch * 0.16;
    float alpha = sampleCenter.a * (1.0 - smoothstep(0.85, 1.0, vProgress));

    gl_FragColor = vec4(color * edgeShade, alpha);
  }
`;

const TONE_COLORS = {
  command: '#F4F2EE',
  muted: '#9898A2',
  crimson: '#FF1E42',
  accent: '#D6D4D0',
  ok: '#F4F2EE',
};

function drawCrimsonSigil(ctx, cx, cy, size, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx - size, cy - size);
  ctx.lineTo(cx + size, cy + size);
  ctx.moveTo(cx + size, cy - size);
  ctx.lineTo(cx - size, cy + size);
  ctx.stroke();
  ctx.restore();
}

function drawShowcaseTexture(canvas, data) {
  const width = 1600;
  const height = 1000;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Base surface (#0E0E12)
  ctx.fillStyle = '#0E0E12';
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid lines
  ctx.strokeStyle = 'rgba(35, 35, 41, 0.5)';
  ctx.lineWidth = 1;
  for (let x = 200; x < width; x += 200) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Outer muted ash frame + Balemoon crimson top hairline
  ctx.strokeStyle = '#232329';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, width - 2, height - 2);

  ctx.fillStyle = '#C8102E';
  ctx.fillRect(0, 0, width, 3);

  // Crimson corner L-brackets for editorial framing
  ctx.strokeStyle = '#C8102E';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1, 34);
  ctx.lineTo(1, 1);
  ctx.lineTo(34, 1);
  ctx.moveTo(width - 34, 1);
  ctx.lineTo(width - 1, 1);
  ctx.lineTo(width - 1, 34);
  ctx.moveTo(1, height - 34);
  ctx.lineTo(1, height - 1);
  ctx.lineTo(34, height - 1);
  ctx.moveTo(width - 34, height - 1);
  ctx.lineTo(width - 1, height - 1);
  ctx.lineTo(width - 1, height - 34);
  ctx.stroke();

  // Top metadata header strip (#060608)
  ctx.fillStyle = '#060608';
  ctx.fillRect(2, 3, width - 4, 74);
  ctx.strokeStyle = '#232329';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 77);
  ctx.lineTo(width, 77);
  ctx.stroke();

  // Crimson X corner sigil + badge text
  drawCrimsonSigil(ctx, 70, 40, 7, '#FF1E42');

  ctx.fillStyle = '#F4F2EE';
  ctx.font = '500 19px "JetBrains Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText(data.badge, 94, 41);

  // Top-right corner sigil + latency readout
  ctx.fillStyle = '#9898A2';
  ctx.textAlign = 'right';
  ctx.fillText(data.metrics[2]?.value ?? '', width - 94, 41);
  ctx.textAlign = 'left';
  drawCrimsonSigil(ctx, width - 70, 40, 7, '#C8102E');

  // Main title & tagline in Cinzel + stark ivory
  ctx.fillStyle = '#F4F2EE';
  ctx.font = '600 84px "Cinzel", Georgia, serif';
  ctx.textBaseline = 'top';
  ctx.fillText(data.title, 64, 128, width - 128);

  ctx.fillStyle = '#C8102E';
  ctx.fillRect(64, 226, 76, 2);

  ctx.fillStyle = '#F4F2EE';
  ctx.font = '500 30px "Cinzel", Georgia, serif';
  ctx.fillText(data.tagline, 64, 250, width - 128);

  ctx.fillStyle = '#9898A2';
  ctx.font = '400 21px "Inter", sans-serif';
  ctx.fillText(data.subtitle, 64, 304, width - 128);

  // Embedded terminal frame (#060608)
  const termX = 64;
  const termY = 378;
  const termW = width - 128;
  const termH = 422;

  ctx.fillStyle = '#060608';
  ctx.fillRect(termX, termY, termW, termH);
  ctx.strokeStyle = '#232329';
  ctx.lineWidth = 2;
  ctx.strokeRect(termX, termY, termW, termH);

  // Terminal header strip
  ctx.fillStyle = '#0E0E12';
  ctx.fillRect(termX + 1, termY + 1, termW - 2, 46);
  ctx.strokeStyle = '#232329';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(termX, termY + 47);
  ctx.lineTo(termX + termW, termY + 47);
  ctx.stroke();

  ctx.fillStyle = '#9898A2';
  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText('TERMINAL // STAGED DIFF TRIAGE', termX + 28, termY + 24);

  ctx.fillStyle = '#FF1E42';
  ctx.textAlign = 'right';
  ctx.fillText('LOCAL ENGINE', termX + termW - 28, termY + 24);
  ctx.textAlign = 'left';

  // Terminal log lines
  ctx.font = '400 22px "JetBrains Mono", monospace';
  data.terminalLines.forEach((line, idx) => {
    const lineY = termY + 96 + idx * 62;
    const isCrimson = line.tone === 'crimson';

    ctx.fillStyle = isCrimson ? '#FF1E42' : '#9898A2';
    ctx.fillText(line.prefix, termX + 28, lineY);

    ctx.fillStyle = TONE_COLORS[line.tone] ?? '#F4F2EE';
    ctx.fillText(line.text, termX + 64, lineY, termW - 96);
  });

  // Bottom metrics bar
  const footerY = 852;
  ctx.strokeStyle = '#232329';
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

    ctx.fillStyle = '#9898A2';
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.textBaseline = 'top';
    ctx.fillText(metric.label, cellX + 48, footerY + 34, colWidth - 80);

    ctx.fillStyle = '#F4F2EE';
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
      className="relative h-[145vh] border-b border-[#232329] bg-[#060608] md:h-[200vh]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden"
      >
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-20 md:px-10 md:pt-24">
          <ClipReveal>
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#9898A2]">
                <CrimsonXMark className="h-2.5 w-2.5 text-[#C8102E]" strokeWidth={2} />
                <span>
                  {featuredGenie.roman} // {featuredGenie.label}
                </span>
              </span>
              <span className="h-px flex-1 bg-[#232329]" aria-hidden="true" />
              <span
                ref={progressReadoutRef}
                className="font-mono text-xs uppercase tracking-[0.2em] text-[#9898A2]"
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
            <article className="border border-[#232329] bg-[#0E0E12] p-8">
              <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-[#9898A2]">
                <Terminal className="h-3.5 w-3.5 text-[#C8102E]" />
                <span>{featuredGenie.badge}</span>
              </div>
              <h2 className="font-display text-4xl font-semibold text-[#F4F2EE]">
                {featuredGenie.title}
              </h2>
              <p className="mt-2 font-mono text-sm text-[#9898A2]">{featuredGenie.tagline}</p>
              <p className="mt-4 text-sm text-[#9898A2]">{featuredGenie.description}</p>
            </article>
          </div>
        )}

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-6 md:px-10 md:pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#232329] bg-[#060608]/90 pt-4 backdrop-blur-sm">
            <div>
              <h2 className="font-display text-lg font-medium tracking-wide text-[#F4F2EE]">
                {featuredGenie.title}{' '}
                <span className="font-mono text-xs font-normal tracking-normal text-[#9898A2]">
                  — {featuredGenie.tagline}
                </span>
              </h2>
              <p className="sr-only">{featuredGenie.description}</p>
            </div>

            <div className="flex items-center gap-6">
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-[#9898A2] sm:inline">
                {featuredGenie.scrollHint}
              </span>
              <a
                href={featuredGenie.cta.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 border border-[#232329] bg-[#0E0E12] px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#F4F2EE] transition-colors hover:border-[#C8102E]"
              >
                <span>{featuredGenie.cta.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#FF1E42]" />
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
