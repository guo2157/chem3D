/**
 * 交互式 3D 原子模型。
 *
 * 使用 Canvas 2D 伪 3D 渲染，不创建独立 WebGL 场景。
 * 电子沿示意轨道运动，支持旋转、暂停和缩放。
 * 这是 Bohr 模型的现代化教学示意，不代表真实电子云或量子力学轨道形状。
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { shellColor } from './ElectronShellDiagram';
import './electron.css';

export interface Atom3DViewerProps {
  symbol: string;
  shells: readonly number[];
  label?: string;
}

interface ElectronData {
  angle: number;
  speed: number;
}

const SIZE = 320;
const NUCLEUS_RADIUS = 20;
const SHELL_GAP = 38;
const BASE_SHELL_RADIUS = 48;
const ELECTRON_RADIUS = 4.5;

export function Atom3DViewer({ symbol, shells, label }: Atom3DViewerProps) {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const rotationRef = useRef({ x: 0.35, y: 0.25 });
  const zoomRef = useRef(1);

  const [playing, setPlaying] = useState(!reducedMotion);
  const [zoom, setZoom] = useState(1);
  const [visibleShells, setVisibleShells] = useState<boolean[]>(
    () => shells.map(() => true),
  );

  const electronsRef = useRef<ElectronData[][]>(
    shells.map((count, layerIndex) =>
      Array.from({ length: count }, (_, i) => ({
        angle: (i * 2 * Math.PI) / count + layerIndex * 0.5,
        speed: 0.012 + layerIndex * 0.004,
      })),
    ),
  );

  // 元素切换时重置电子位置
  useEffect(() => {
    electronsRef.current = shells.map((count, layerIndex) =>
      Array.from({ length: count }, (_, i) => ({
        angle: (i * 2 * Math.PI) / count + layerIndex * 0.5,
        speed: 0.012 + layerIndex * 0.004,
      })),
    );
    setVisibleShells(shells.map(() => true));
    rotationRef.current = { x: 0.35, y: 0.25 };
    setZoom(1);
    zoomRef.current = 1;
  }, [symbol]);

  useEffect(() => {
    setPlaying(!reducedMotion);
  }, [reducedMotion]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const z = zoomRef.current;
    const rx = rotationRef.current.x;
    const ry = rotationRef.current.y;
    const shellsCount = shells.length;

    for (let layer = 0; layer < shellsCount; layer += 1) {
      if (!visibleShells[layer]) continue;
      const r = (BASE_SHELL_RADIUS + layer * SHELL_GAP) * z;
      const color = shellColor(layer);

      // 绘制电子层环（椭圆模拟 3D 透视）
      ctx.beginPath();
      ctx.ellipse(cx, cy, r, r * Math.cos(rx), ry * 0.4, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.3;
      ctx.stroke();
      ctx.globalAlpha = 1;

      // 绘制电子
      const electrons = electronsRef.current[layer];
      for (const e of electrons) {
        const ex = cx + r * Math.cos(e.angle);
        const ey = cy + r * Math.cos(rx) * Math.sin(e.angle);
        const scale = 0.7 + 0.3 * ((Math.sin(e.angle + ry) + 1) / 2);

        ctx.beginPath();
        ctx.arc(ex, ey, ELECTRON_RADIUS * scale * z, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        // 电子光点
        ctx.beginPath();
        ctx.arc(
          ex - 1,
          ey - 1,
          ELECTRON_RADIUS * scale * z * 0.45,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.fill();
      }
    }

    // 原子核
    ctx.beginPath();
    ctx.arc(cx, cy, NUCLEUS_RADIUS * z, 0, Math.PI * 2);
    const gradient = ctx.createRadialGradient(
      cx - 2,
      cy - 2,
      NUCLEUS_RADIUS * z * 0.1,
      cx,
      cy,
      NUCLEUS_RADIUS * z,
    );
    gradient.addColorStop(0, '#fdfdfd');
    gradient.addColorStop(0.6, '#0f766e');
    gradient.addColorStop(1, '#0a3d38');
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.strokeStyle = '#115e59';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 核内符号
    ctx.fillStyle = '#fff';
    ctx.font = `650 ${NUCLEUS_RADIUS * z * 0.58}px 'Segoe UI', Roboto, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(symbol, cx, cy);
  }, [shells, visibleShells, symbol]);

  const animate = useCallback(() => {
    if (playing) {
      for (const layer of electronsRef.current) {
        for (const e of layer) {
          e.angle += e.speed;
          if (e.angle > Math.PI * 2) e.angle -= Math.PI * 2;
        }
      }
    }
    draw();
    rafRef.current = requestAnimationFrame(animate);
  }, [playing, draw]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [animate]);

  // 拖拽旋转
  const dragRef = useRef<{ startX: number; startY: number; rx: number; ry: number } | null>(null);

  const onPointerDown = useCallback(
    (event: React.PointerEvent) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      dragRef.current = {
        startX: event.clientX,
        startY: event.clientY,
        rx: rotationRef.current.x,
        ry: rotationRef.current.y,
      };
    },
    [],
  );

  const onPointerMove = useCallback((event: React.PointerEvent) => {
    if (!dragRef.current) return;
    const dx = event.clientX - dragRef.current.startX;
    const dy = event.clientY - dragRef.current.startY;
    rotationRef.current = {
      x: Math.max(-1.2, Math.min(1.2, dragRef.current.rx - dy * 0.006)),
      y: dragRef.current.ry + dx * 0.006,
    };
  }, []);

  const onPointerUp = useCallback((event: React.PointerEvent) => {
    event.currentTarget.releasePointerCapture(event.pointerId);
    dragRef.current = null;
  }, []);

  const resetView = useCallback(() => {
    rotationRef.current = { x: 0.35, y: 0.25 };
    setZoom(1);
    zoomRef.current = 1;
  }, []);

  const handleZoom = useCallback((delta: number) => {
    const next = Math.max(0.5, Math.min(1.8, zoomRef.current + delta));
    zoomRef.current = next;
    setZoom(next);
  }, []);

  const toggleShell = useCallback((index: number) => {
    setVisibleShells((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  }, []);

  return (
    <div className="atom-3d-viewer" role="img" aria-label={label ? `${label} 的 3D 原子模型` : '3D 原子模型'}>
      <canvas
        ref={canvasRef}
        className="atom-3d-canvas"
        width={SIZE}
        height={SIZE}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{ touchAction: 'none' }}
      />

      <div className="atom-3d-controls" role="group" aria-label="3D 原子模型控制">
        <button onClick={() => setPlaying((prev) => !prev)} aria-label={playing ? '暂停' : '播放'}>
          {playing ? <Pause /> : <Play />}
        </button>
        <button onClick={resetView} aria-label="重置视角">
          <RotateCcw />
        </button>
        <button onClick={() => handleZoom(-0.15)} aria-label="缩小">
          <ZoomOut />
        </button>
        <button onClick={() => handleZoom(0.15)} aria-label="放大">
          <ZoomIn />
        </button>
      </div>

      <div className="atom-3d-shell-toggles" role="group" aria-label="电子层显示">
        {shells.map((count, index) => (
          <button
            key={`shell-toggle-${index}`}
            className={`atom-shell-toggle${visibleShells[index] ? ' active' : ''}`}
            onClick={() => toggleShell(index)}
            aria-pressed={visibleShells[index]}
          >
            <span
              className="shell-toggle-dot"
              style={{ background: shellColor(index) }}
            />
            {['K', 'L', 'M', 'N', 'O', 'P', 'Q'][index] ?? index + 1}层
          </button>
        ))}
      </div>

      <p className="electron-data-note">
        3D 原子模型为 Bohr 式的教学示意，电子沿示意轨道运动不代表真实电子云或量子力学轨道形状。
      </p>
    </div>
  );
}
