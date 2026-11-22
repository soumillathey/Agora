"use client";

import React, { useEffect, useRef, useState } from "react";
import { Activity, Sliders, Eye, RefreshCw } from "lucide-react";

// WebGL GLSL Shaders for Industrial Sensor Telemetry Simulation
const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// Fragment Shader: Renders an undulating multi-harmonic electromagnetic resonance field
// representing load cell vibration dampening, noise filtering, and edge sensor harmonics
const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_frequency;
uniform float u_speed;
uniform float u_wireframe;

// Simplex-style 2D hash & noise
vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(dot(hash(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
                 dot(hash(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
             mix(dot(hash(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
                 dot(hash(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x), u.y);
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec2 mouseNorm = (u_mouse / u_resolution.xy) * 2.0 - 1.0;
  
  // Perspective projection tilt for 2.5D topographic radar plane
  float z = uv.y + 0.65;
  if (z <= 0.05) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  
  vec2 p = vec2(uv.x / z, 1.0 / z);
  p.y += u_time * (0.35 * u_speed);
  p.x += mouseNorm.x * 0.25;

  // Multi-frequency wave calculation (simulating 6 load cell strain gauges)
  float freq = u_frequency;
  float wave1 = sin(p.x * 3.5 * freq + u_time * 1.2 * u_speed) * 0.25;
  float wave2 = cos(p.y * 4.0 * freq - u_time * 0.9 * u_speed) * 0.2;
  float n = noise(p * 2.5 + vec2(u_time * 0.15)) * 0.35;
  
  float elevation = wave1 + wave2 + n;
  
  // Grid line density (isometric telemetry grid)
  vec2 grid = abs(fract(p * 4.0 - 0.5) - 0.5) / fwidth(p * 4.0);
  float line = min(grid.x, grid.y);
  float gridMask = 1.0 - min(line, 1.0);

  // Elevation contour scanlines
  float contour = abs(fract(elevation * 5.0) - 0.5) / fwidth(elevation * 5.0);
  float contourMask = 1.0 - min(contour, 1.0);

  // Depth fade
  float depthFade = smoothstep(12.0, 1.2, p.y) * smoothstep(0.05, 0.4, z);

  // Color palette: Anthropic restrained accents (Cactus #BCD1CA, Sky #6A9BCC, Clay #D97757 over #000000)
  vec3 bgCol = vec3(0.015, 0.015, 0.018); // Deep graphite
  vec3 gridCol = vec3(0.24, 0.24, 0.26); // Subtle metallic line
  
  // Dynamic chromatic resonance when elevation peaks
  vec3 peakCol = mix(
    vec3(0.42, 0.61, 0.80), // Sky #6A9BCC
    vec3(0.74, 0.82, 0.79), // Cactus #BCD1CA
    smoothstep(-0.2, 0.4, elevation)
  );

  // Add clay accent highlights on steep gradients
  if (elevation > 0.32) {
    peakCol = mix(peakCol, vec3(0.85, 0.47, 0.34), (elevation - 0.32) * 2.5); // Clay #D97757
  }

  vec3 col = bgCol;
  col += gridCol * gridMask * 0.45 * depthFade;
  col += peakCol * contourMask * 0.85 * depthFade;
  
  // Center laser scanline sweeping forward
  float beam = smoothstep(0.08, 0.0, abs(sin(p.y * 1.5 - u_time * 2.5 * u_speed)));
  col += vec3(0.42, 0.85, 0.65) * beam * 0.35 * depthFade;

  // Vignette edges
  float vignette = smoothstep(1.8, 0.4, length(uv));
  col *= vignette;

  gl_FragColor = vec4(col, 1.0);
}
`;

export const TelemetryShader: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number | null>(null);
  const [frequency, setFrequency] = useState<number>(1.0);
  const [speed, setSpeed] = useState<number>(1.0);
  const [activeHarmonic, setActiveHarmonic] = useState<string>("LC-01:06 Multi-Axis");
  const [isSupported, setIsSupported] = useState<boolean>(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const gl =
      canvas.getContext("webgl", { antialias: false, alpha: false }) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (!gl) {
      setIsSupported(false);
      return;
    }

    // Helper: Compile shader
    const compileShader = (type: number, source: string): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader compile error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertShader = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragShader = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

    if (!vertShader || !fragShader) {
      setIsSupported(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program link error:", gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Fullscreen quad buffer
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uResolution = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uFrequency = gl.getUniformLocation(program, "u_frequency");
    const uSpeed = gl.getUniformLocation(program, "u_speed");

    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = rect.height - (e.clientY - rect.top);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Handle high-DPI resize
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = canvas.parentElement?.clientWidth || 800;
      const height = canvas.parentElement?.clientHeight || 480;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Animation Loop with scroll pause via IntersectionObserver
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    intersectionObserver.observe(canvas);

    const startTime = performance.now();

    const render = () => {
      if (isVisible) {
        const elapsed = (performance.now() - startTime) * 0.001;
        gl.useProgram(program);
        gl.uniform1f(uTime, prefersReducedMotion ? 1.0 : elapsed);
        gl.uniform2f(uMouse, mouseX, mouseY);
        gl.uniform1f(uFrequency, frequency);
        gl.uniform1f(uSpeed, prefersReducedMotion ? 0.0 : speed);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      animationFrameId.current = requestAnimationFrame(render);
    };

    animationFrameId.current = requestAnimationFrame(render);

    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      gl.deleteProgram(program);
    };
  }, [frequency, speed]);

  return (
    <div className="relative w-full rounded-[16px] border border-[#3d3d3a] bg-[#000000] overflow-hidden select-none">
      {/* Shader Top Control Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#3d3d3a] bg-[#141413]/90 backdrop-blur-md text-xs font-mono">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[#000000] border border-[#3d3d3a]">
            <Activity className="w-3.5 h-3.5 text-[#bcd1ca]" aria-hidden="true" />
            <span className="text-[#faf9f5] font-bold tracking-wider">
              HARDWARE SHADER // 60 FPS GLSL
            </span>
          </div>
          <span className="text-[#87867f] hidden sm:inline">
            Load Cell Dynamic Strain &amp; Vibration Decomposition
          </span>
        </div>

        {/* Live Controls */}
        <div className="flex items-center gap-4 text-[#b0aea5]">
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[#87867f]">MODE:</span>
            <span className="text-[11px] font-bold text-[#faf9f5] bg-[#000000] px-2 py-0.5 rounded-[4px] border border-[#3d3d3a]">
              {activeHarmonic}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <label htmlFor="freq-slider" className="text-[11px] text-[#87867f]">
              DAMPING:
            </label>
            <input
              id="freq-slider"
              type="range"
              min="0.5"
              max="2.2"
              step="0.1"
              value={frequency}
              onChange={(e) => setFrequency(parseFloat(e.target.value))}
              className="w-20 accent-[#bcd1ca] cursor-pointer"
              aria-label="Adjust resonance frequency"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setFrequency(1.0);
              setSpeed(speed === 1.0 ? 1.6 : 1.0);
              setActiveHarmonic(
                activeHarmonic.includes("Multi") ? "Kalman Filtered" : "LC-01:06 Multi-Axis"
              );
            }}
            aria-label="Toggle harmonic filter preset"
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#000000] hover:bg-[#3d3d3a] text-[#faf9f5] border border-[#3d3d3a] transition-colors cursor-pointer text-[11px]"
          >
            <RefreshCw className="w-3 h-3 text-[#bcd1ca]" aria-hidden="true" />
            <span>Cycle Filter</span>
          </button>
        </div>
      </div>

      {/* Main WebGL Canvas Viewport */}
      <div className="relative w-full aspect-[21/9] min-h-[360px] sm:min-h-[460px] flex items-center justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ display: isSupported ? "block" : "none" }}
        />

        {!isSupported && (
          <div className="relative z-10 text-center p-6 text-[#b0aea5] font-mono text-xs">
            WebGL acceleration unavailable on this device. Fallback static telemetry active.
          </div>
        )}

        {/* Ethereal Floating Telemetry Overlay (Editorial typography on top of shader) */}
        <div className="absolute top-6 left-6 z-10 max-w-md pointer-events-none">
          <div className="font-mono text-[11px] text-[#87867f] uppercase tracking-wider mb-1 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6a9bcc]" aria-hidden="true" />
            <span>Harmonic Resonance Map</span>
          </div>
          <h3 className="font-sans font-bold text-lg sm:text-2xl text-[#faf9f5] leading-tight">
            Sub-second signal conditioning at the edge.
          </h3>
          <p className="mt-2 font-serif text-sm text-[#b0aea5] leading-relaxed hidden sm:block">
            Raw strain gauge micro-volt oscillations decomposed into static tare/gross vectors using local FPGA &amp; GPU tensor acceleration.
          </p>
        </div>

        {/* Live Coordinate Crosshairs (Bottom Right) */}
        <div className="absolute bottom-4 right-5 z-10 pointer-events-none font-mono text-[10px] text-[#87867f] flex items-center gap-4 bg-[#000000]/80 px-3 py-1.5 rounded-[4px] border border-[#3d3d3a] backdrop-blur-sm">
          <span>SAMPLING: 2,400 Hz</span>
          <span>FILTER: 4th-Order Butterworth</span>
          <span className="text-[#10b981]">JITTER: &lt; 0.02%</span>
        </div>
      </div>
    </div>
  );
};
