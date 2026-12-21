"use client";

import { useEffect, useRef } from "react";
import { DITHER_DISPLAY_SHADER, DITHER_SIMULATION_SHADER, DITHER_VERTEX_SHADER } from "@/app/_constants/dither-shaders";
import { DITHER_ENGINE } from "@/app/_constants/motion";
import { hexToRgbUnit } from "@/app/_lib/color";

type Target = { texture: WebGLTexture; framebuffer: WebGLFramebuffer };

const compile = (gl: WebGL2RenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
};

const link = (gl: WebGL2RenderingContext, fragment: string) => {
  const vertexShader = compile(gl, gl.VERTEX_SHADER, DITHER_VERTEX_SHADER);
  const fragmentShader = compile(gl, gl.FRAGMENT_SHADER, fragment);
  const program = gl.createProgram();
  if (!vertexShader || !fragmentShader || !program) return null;
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.bindAttribLocation(program, 0, "aPosition");
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
};

const createTarget = (gl: WebGL2RenderingContext, width: number, height: number): Target | null => {
  const texture = gl.createTexture();
  const framebuffer = gl.createFramebuffer();
  if (!texture || !framebuffer) return null;
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  return { texture, framebuffer };
};

export const useDitherTrail = (containerRef: React.RefObject<HTMLDivElement | null>, options: DitherTrailOptions) => {
  const optionsRef = useRef(options);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    container.appendChild(canvas);
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
    const simulation = gl ? link(gl, DITHER_SIMULATION_SHADER) : null;
    const display = gl ? link(gl, DITHER_DISPLAY_SHADER) : null;
    const quad = gl?.createBuffer() ?? null;
    if (!gl || !simulation || !display || !quad) {
      canvas.remove();
      return;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const state = {
      targets: [] as Target[],
      cssHeight: 1,
      simWidth: 1,
      simHeight: 1,
      pixelRatio: 1,
      pointer: { x: -1, y: -1 },
      lastPointer: { x: -1, y: -1 },
      speed: 0,
      visible: true,
      frame: 0,
      start: performance.now(),
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const simScale = Math.min(1, Math.sqrt(DITHER_ENGINE.maxSimulationPixels / Math.max(1, rect.width * rect.height)));
      state.pixelRatio = Math.min(window.devicePixelRatio || 1, DITHER_ENGINE.maxPixelRatio);
      state.cssHeight = Math.max(1, rect.height);
      canvas.width = Math.max(1, Math.round(rect.width * state.pixelRatio));
      canvas.height = Math.max(1, Math.round(rect.height * state.pixelRatio));
      state.simWidth = Math.max(1, Math.round(rect.width * simScale));
      state.simHeight = Math.max(1, Math.round(rect.height * simScale));
      state.targets.forEach(({ texture, framebuffer }) => {
        gl.deleteTexture(texture);
        gl.deleteFramebuffer(framebuffer);
      });
      state.targets = [0, 1].flatMap(() => {
        const target = createTarget(gl, state.simWidth, state.simHeight);
        return target ? [target] : [];
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      state.pointer = { x: (event.clientX - rect.left) / rect.width, y: 1 - (event.clientY - rect.top) / rect.height };
    };

    const render = (now: number) => {
      state.frame = requestAnimationFrame(render);
      if (!state.visible || document.hidden || state.targets.length < 2) return;
      const settings = optionsRef.current;
      const [read, write] = state.targets;
      const travelled = state.lastPointer.x < 0 ? 0 : Math.hypot(state.pointer.x - state.lastPointer.x, state.pointer.y - state.lastPointer.y);
      state.speed += (travelled - state.speed) * DITHER_ENGINE.speedSmoothing;
      state.lastPointer = { ...state.pointer };

      gl.useProgram(simulation);
      gl.bindFramebuffer(gl.FRAMEBUFFER, write.framebuffer);
      gl.viewport(0, 0, state.simWidth, state.simHeight);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, read.texture);
      gl.uniform1i(gl.getUniformLocation(simulation, "uState"), 0);
      gl.uniform2f(gl.getUniformLocation(simulation, "uTexel"), 1 / state.simWidth, 1 / state.simHeight);
      gl.uniform2f(gl.getUniformLocation(simulation, "uPointer"), state.pointer.x, state.pointer.y);
      gl.uniform1f(gl.getUniformLocation(simulation, "uAspect"), state.simWidth / state.simHeight);
      gl.uniform1f(gl.getUniformLocation(simulation, "uRadius"), settings.radius * (DITHER_ENGINE.referenceHeight / state.cssHeight));
      gl.uniform1f(gl.getUniformLocation(simulation, "uIntensity"), settings.intensity);
      gl.uniform1f(gl.getUniformLocation(simulation, "uSpeed"), state.speed);
      gl.uniform1f(gl.getUniformLocation(simulation, "uDecay"), settings.decay);
      gl.uniform1f(gl.getUniformLocation(simulation, "uTime"), (now - state.start) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      gl.useProgram(display);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindTexture(gl.TEXTURE_2D, write.texture);
      gl.uniform1i(gl.getUniformLocation(display, "uState"), 0);
      gl.uniform3f(gl.getUniformLocation(display, "uColor"), ...hexToRgbUnit(settings.color));
      gl.uniform1f(gl.getUniformLocation(display, "uOpacity"), settings.opacity);
      gl.uniform1f(gl.getUniformLocation(display, "uExponent"), settings.exponent);
      gl.uniform1f(gl.getUniformLocation(display, "uCell"), settings.ditherSize * state.pixelRatio);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      state.targets = [write, read];
    };

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      state.visible = Boolean(entry?.isIntersecting);
    });
    resize();
    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    state.frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(state.frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
  }, [containerRef]);
};
