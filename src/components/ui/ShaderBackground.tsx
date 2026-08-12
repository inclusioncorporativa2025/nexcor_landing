"use client";

import { useEffect, useRef } from "react";
import {
  proteanCloudsFragmentShaderWebGL1,
  proteanCloudsFragmentShaderWebGL2,
  proteanCloudsVertexShaderWebGL1,
  proteanCloudsVertexShaderWebGL2,
} from "@/lib/shaders/proteanClouds";
import "./ShaderBackground.css";

const DESKTOP_RENDER_SCALE = 0.55;
const MOBILE_RENDER_SCALE = 0.35;
const MAX_DPR = 1;
const MOUSE_SMOOTHING = 0.1;

function getRenderScale() {
  return window.matchMedia("(max-width: 768px)").matches
    ? MOBILE_RENDER_SCALE
    : DESKTOP_RENDER_SCALE;
}

function createShader(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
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
}

function createProgram(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
  vertexSource: string,
  fragmentSource: string
): WebGLProgram | null {
  const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertexShader || !fragmentShader) return null;

  const program = gl.createProgram();
  if (!program) return null;

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Program link error:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }

  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  return program;
}

type ShaderBackgroundProps = {
  className?: string;
  revealing?: boolean;
  onReady?: () => void;
};

export function ShaderBackground({
  className,
  revealing = false,
  onReady,
}: ShaderBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseSmoothRef = useRef({ x: 0, y: 0 });
  const onReadyRef = useRef(onReady);

  onReadyRef.current = onReady;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl2 = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      preserveDrawingBuffer: false,
      powerPreference: "high-performance",
    });

    const gl1 = gl2
      ? null
      : canvas.getContext("webgl", {
          alpha: false,
          antialias: false,
          preserveDrawingBuffer: false,
          powerPreference: "high-performance",
        });

    const gl = gl2 ?? gl1;
    if (!gl) {
      console.error("WebGL no disponible");
      return;
    }

    const program = createProgram(
      gl,
      gl2 ? proteanCloudsVertexShaderWebGL2 : proteanCloudsVertexShaderWebGL1,
      gl2 ? proteanCloudsFragmentShaderWebGL2 : proteanCloudsFragmentShaderWebGL1
    );

    if (!program) return;

    const positionLocation = gl.getAttribLocation(program, "aPosition");
    const resolutionLocation = gl.getUniformLocation(program, "iResolution");
    const timeLocation = gl.getUniformLocation(program, "iTime");
    const mouseLocation = gl.getUniformLocation(program, "iMouse");

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    let animationFrame = 0;
    let isTabVisible = document.visibilityState === "visible";
    let isInView = true;
    let hasNotifiedReady = false;
    let width = 1;
    let height = 1;
    const startTime = performance.now();

    const isActive = () => isTabVisible && isInView;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const rect = canvas.getBoundingClientRect();
      const displayWidth = rect.width || window.innerWidth;
      const displayHeight = rect.height || window.innerHeight;
      const renderScale = getRenderScale();

      width = Math.max(1, Math.floor(displayWidth * dpr * renderScale));
      height = Math.max(1, Math.floor(displayHeight * dpr * renderScale));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      gl.viewport(0, 0, width, height);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const scaleX = width / rect.width;
      const scaleY = height / rect.height;

      mouseTargetRef.current = {
        x: (event.clientX - rect.left) * scaleX,
        y: (rect.height - (event.clientY - rect.top)) * scaleY,
      };
    };

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState === "visible";
      if (isActive()) {
        animationFrame = requestAnimationFrame(render);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isActive()) {
          animationFrame = requestAnimationFrame(render);
        }
      },
      { threshold: 0 }
    );

    const render = (now: number) => {
      if (!isActive()) return;

      const mouseTarget = mouseTargetRef.current;
      const mouseSmooth = mouseSmoothRef.current;

      mouseSmooth.x += (mouseTarget.x - mouseSmooth.x) * MOUSE_SMOOTHING;
      mouseSmooth.y += (mouseTarget.y - mouseSmooth.y) * MOUSE_SMOOTHING;

      gl.uniform3f(resolutionLocation, width, height, 1);
      gl.uniform1f(timeLocation, (now - startTime) * 0.001);
      gl.uniform4f(mouseLocation, mouseSmooth.x, mouseSmooth.y, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!hasNotifiedReady) {
        hasNotifiedReady = true;
        onReadyRef.current?.();
      }

      animationFrame = requestAnimationFrame(render);
    };

    const resizeObserver = new ResizeObserver(resize);

    resize();
    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    animationFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
    };
  }, []);

  const canvasClassName = [
    "shader-background",
    revealing ? "shader-background--revealing" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <canvas ref={canvasRef} className={canvasClassName} aria-hidden="true" />;
}
