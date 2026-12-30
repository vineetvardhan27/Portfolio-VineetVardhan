"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useReducedMotion } from "@/lib/reduced-motion";

interface Point {
  x: number;
  y: number;
}

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

interface EatRipple {
  x: number;
  y: number;
  progress: number;
}

const COLS = 22;
const ROWS = 7;
const STEP_DURATION_MS = 145;
const MAX_SIMULATION_LENGTH = 26;

const DIR_VECTORS: Record<Direction, Point> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

const OPPOSITE_DIR: Record<Direction, Direction> = {
  UP: "DOWN",
  DOWN: "UP",
  LEFT: "RIGHT",
  RIGHT: "LEFT",
};

const ALL_DIRS: Direction[] = ["UP", "DOWN", "LEFT", "RIGHT"];

function createInitialSnake(): Point[] {
  return [
    { x: 6, y: 3 },
    { x: 5, y: 3 },
    { x: 4, y: 3 },
    { x: 3, y: 3 },
  ];
}

function spawnFreeDot(snake: Point[], avoid?: Point): Point {
  const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
  if (avoid) occupied.add(`${avoid.x},${avoid.y}`);

  const candidates: Point[] = [];
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (!occupied.has(`${x},${y}`)) {
        candidates.push({ x, y });
      }
    }
  }

  if (candidates.length === 0) return { x: 15, y: 3 };
  return candidates[Math.floor(Math.random() * candidates.length)];
}

/**
 * Breadth-first count of open cells reachable from start without hitting body.
 * Keeps autonomous random wandering from trapping itself prematurely.
 */
function countReachableCells(start: Point, body: Point[], limit: number): number {
  const blocked = new Set(body.map((b) => `${b.x},${b.y}`));
  const visited = new Set<string>([`${start.x},${start.y}`]);
  const queue: Point[] = [start];
  let idx = 0;

  while (idx < queue.length && visited.size < limit) {
    const cur = queue[idx++];
    for (const d of ALL_DIRS) {
      const vec = DIR_VECTORS[d];
      const nx = cur.x + vec.x;
      const ny = cur.y + vec.y;
      const key = `${nx},${ny}`;
      if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) continue;
      if (blocked.has(key) || visited.has(key)) continue;
      visited.add(key);
      queue.push({ x: nx, y: ny });
    }
  }

  return visited.size;
}

/**
 * Chooses next autonomous move blending organic random exploration (~32%)
 * with weighted attraction toward the target dot (~68%) while avoiding collisions.
 */
function pickAutonomousDirection(
  snake: Point[],
  currentDir: Direction,
  dot: Point
): Direction | null {
  const head = snake[0];
  const tail = snake[snake.length - 1];
  const bodyWithoutTail = snake.slice(0, -1);

  const safeMoves = ALL_DIRS.filter((d) => {
    if (d === OPPOSITE_DIR[currentDir]) return false;
    const vec = DIR_VECTORS[d];
    const nx = head.x + vec.x;
    const ny = head.y + vec.y;
    if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) return false;
    const willEat = nx === dot.x && ny === dot.y;
    const checkSet = willEat ? snake : bodyWithoutTail;
    return !checkSet.some((seg) => seg.x === nx && seg.y === ny);
  });

  if (safeMoves.length === 0) return null;

  const scored = safeMoves.map((d) => {
    const vec = DIR_VECTORS[d];
    const nextPt = { x: head.x + vec.x, y: head.y + vec.y };
    const willEat = nextPt.x === dot.x && nextPt.y === dot.y;
    const futureBody = willEat ? snake : [nextPt, ...bodyWithoutTail];
    const openSpace = countReachableCells(nextPt, futureBody, snake.length + 6);
    const dist = Math.abs(nextPt.x - dot.x) + Math.abs(nextPt.y - dot.y);
    const notTrapped = openSpace >= Math.min(snake.length, 10);
    // Avoid dead-end tail corner if another open path exists
    const sameAsCurrent = d === currentDir ? 1 : 0;
    return { d, dist, notTrapped, openSpace, sameAsCurrent, willEat, tailDist: Math.abs(nextPt.x - tail.x) + Math.abs(nextPt.y - tail.y) };
  });

  const healthy = scored.filter((m) => m.notTrapped);
  const pool = healthy.length > 0 ? healthy : scored.sort((a, b) => b.openSpace - a.openSpace).slice(0, 1);

  // Instant win if adjacent to dot cleanly
  const winning = pool.find((m) => m.willEat);
  if (winning) return winning.d;

  // Weighted random draw: clear foraging focus toward the dot with ~22% organic detours
  const minDist = Math.min(...pool.map((p) => p.dist));
  const weights = pool.map((m) => {
    let w = m.dist === minDist ? 5.5 : 0.8;
    if (m.sameAsCurrent && m.dist === minDist) w += 0.8;
    w += Math.random() * 1.4;
    return { d: m.d, w };
  });

  const totalWeight = weights.reduce((acc, item) => acc + item.w, 0);
  let r = Math.random() * totalWeight;
  for (const item of weights) {
    r -= item.w;
    if (r <= 0) return item.d;
  }
  return weights[0].d;
}

export function FooterSnake() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [dotsEaten, setDotsEaten] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [controlMode, setControlMode] = useState<"auto" | "manual">("auto");

  const pausedRef = useRef<boolean>(false);
  const visibleRef = useRef<boolean>(true);
  const modeRef = useRef<"auto" | "manual">("auto");
  const manualQueueRef = useRef<Direction[]>([]);
  const lastManualInputRef = useRef<number>(0);

  const simRef = useRef<{
    prevSnake: Point[];
    currSnake: Point[];
    dir: Direction;
    dot: Point;
    ripples: EatRipple[];
    lastStepTime: number;
    resetFlash: number;
  }>({
    prevSnake: createInitialSnake(),
    currSnake: createInitialSnake(),
    dir: "RIGHT",
    dot: { x: 15, y: 3 },
    ripples: [],
    lastStepTime: 0,
    resetFlash: 0,
  });

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    visibleRef.current = isVisible;
  }, [isVisible]);

  useEffect(() => {
    modeRef.current = controlMode;
  }, [controlMode]);

  const handleReset = useCallback(() => {
    const fresh = createInitialSnake();
    simRef.current = {
      prevSnake: fresh.map((p) => ({ ...p })),
      currSnake: fresh,
      dir: "RIGHT",
      dot: spawnFreeDot(fresh),
      ripples: [],
      lastStepTime: performance.now(),
      resetFlash: 0,
    };
    manualQueueRef.current = [];
    setDotsEaten(0);
    setControlMode("auto");
    setPaused(false);
  }, []);

  // Observe visibility so offscreen animation uses zero CPU
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const checkRect = () => {
      const r = el.getBoundingClientRect();
      const inView = r.bottom > -40 && r.top < window.innerHeight + 40;
      setIsVisible(inView);
    };

    checkRect();
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          setIsVisible(entries[0]?.isIntersecting ?? true);
        },
        { threshold: 0.01, rootMargin: "40px" }
      );
      io.observe(el);
    }
    window.addEventListener("scroll", checkRect, { passive: true });
    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", checkRect);
    };
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const gx = Math.max(0, Math.min(COLS - 1, Math.floor(((e.clientX - rect.left) / rect.width) * COLS)));
    const gy = Math.max(0, Math.min(ROWS - 1, Math.floor(((e.clientY - rect.top) / rect.height) * ROWS)));

    const occupied = simRef.current.currSnake.some((s) => s.x === gx && s.y === gy);
    if (!occupied) {
      simRef.current.dot = { x: gx, y: gy };
      simRef.current.ripples.push({ x: gx, y: gy, progress: 0 });
    }
    if (paused) setPaused(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const keyMap: Record<string, Direction> = {
      ArrowUp: "UP",
      w: "UP",
      W: "UP",
      ArrowDown: "DOWN",
      s: "DOWN",
      S: "DOWN",
      ArrowLeft: "LEFT",
      a: "LEFT",
      A: "LEFT",
      ArrowRight: "RIGHT",
      d: "RIGHT",
      D: "RIGHT",
    };

    const next = keyMap[e.key];
    if (!next) return;
    e.preventDefault();

    setControlMode("manual");
    if (paused) setPaused(false);
    lastManualInputRef.current = performance.now();

    const lastQueued =
      manualQueueRef.current.length > 0
        ? manualQueueRef.current[manualQueueRef.current.length - 1]
        : simRef.current.dir;
    if (next !== OPPOSITE_DIR[lastQueued] && next !== lastQueued && manualQueueRef.current.length < 3) {
      manualQueueRef.current.push(next);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 308;
    let height = 98;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isDark = document.documentElement.classList.contains("dark");

    let drawPending = false;
    const scheduleDraw = () => {
      if (drawPending) return;
      drawPending = true;
      animId = window.requestAnimationFrame((ts) => {
        drawPending = false;
        drawFrame(ts);
      });
    };

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (shouldReduceMotion) scheduleDraw();
    };

    updateSize();

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateSize) : null;
    if (ro) ro.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (shouldReduceMotion) scheduleDraw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const stepSimulation = (now: number) => {
      const sim = simRef.current;
      sim.prevSnake = sim.currSnake.map((p) => ({ ...p }));

      // Return gracefully to autonomous simulation after 6s of no manual keys
      if (modeRef.current === "manual" && now - lastManualInputRef.current > 6000) {
        setControlMode("auto");
      }

      let chosenDir: Direction | null = null;
      if (modeRef.current === "manual" && manualQueueRef.current.length > 0) {
        chosenDir = manualQueueRef.current.shift()!;
      } else if (modeRef.current === "manual") {
        chosenDir = sim.dir;
      } else {
        chosenDir = pickAutonomousDirection(sim.currSnake, sim.dir, sim.dot);
      }

      if (!chosenDir) {
        // Trapped -> reset smoothly into a fresh compact snake
        const fresh = createInitialSnake();
        sim.prevSnake = fresh.map((p) => ({ ...p }));
        sim.currSnake = fresh;
        sim.dir = "RIGHT";
        sim.dot = spawnFreeDot(fresh);
        sim.resetFlash = 1;
        return;
      }

      sim.dir = chosenDir;
      const vec = DIR_VECTORS[chosenDir];
      const nextHead = {
        x: sim.currSnake[0].x + vec.x,
        y: sim.currSnake[0].y + vec.y,
      };

      // Safety check for manual wall/self hits
      const ate = nextHead.x === sim.dot.x && nextHead.y === sim.dot.y;
      const bodyToCheck = ate ? sim.currSnake : sim.currSnake.slice(0, -1);
      const hitWall = nextHead.x < 0 || nextHead.x >= COLS || nextHead.y < 0 || nextHead.y >= ROWS;
      const hitSelf = bodyToCheck.some((s) => s.x === nextHead.x && s.y === nextHead.y);

      if (hitWall || hitSelf) {
        const fallback = pickAutonomousDirection(sim.currSnake, sim.dir, sim.dot);
        if (!fallback) {
          const fresh = createInitialSnake();
          sim.prevSnake = fresh.map((p) => ({ ...p }));
          sim.currSnake = fresh;
          sim.dir = "RIGHT";
          sim.dot = spawnFreeDot(fresh);
          sim.resetFlash = 1;
          return;
        }
        sim.dir = fallback;
        const fv = DIR_VECTORS[fallback];
        nextHead.x = sim.currSnake[0].x + fv.x;
        nextHead.y = sim.currSnake[0].y + fv.y;
      }

      const willEat = nextHead.x === sim.dot.x && nextHead.y === sim.dot.y;
      const nextSnake = [nextHead, ...sim.currSnake];

      if (willEat) {
        sim.ripples.push({ x: sim.dot.x, y: sim.dot.y, progress: 0 });
        setDotsEaten((prev) => prev + 1);

        // Trim gently once snake exceeds showcase max length so it never stalls permanently
        if (nextSnake.length > MAX_SIMULATION_LENGTH) {
          nextSnake.pop();
        } else {
          // Pad prevSnake tail so segment interpolation remains continuous
          const tail = sim.prevSnake[sim.prevSnake.length - 1];
          sim.prevSnake.push({ ...tail });
        }

        sim.currSnake = nextSnake;
        sim.dot = spawnFreeDot(nextSnake, sim.dot);
      } else {
        nextSnake.pop();
        sim.currSnake = nextSnake;
      }
    };

    const drawFrame = (now: number) => {
      const sim = simRef.current;
      if (!sim.lastStepTime) sim.lastStepTime = now;

      const isAnimating = !shouldReduceMotion && !pausedRef.current && visibleRef.current;
      if (isAnimating) {
        const elapsed = now - sim.lastStepTime;
        if (elapsed >= STEP_DURATION_MS) {
          sim.lastStepTime = now - (elapsed % STEP_DURATION_MS);
          stepSimulation(now);
        }
      } else {
        sim.lastStepTime = now;
      }

      const t = isAnimating
        ? Math.min(1, Math.max(0, (now - sim.lastStepTime) / STEP_DURATION_MS))
        : 1;

      const cellW = width / COLS;
      const cellH = height / ROWS;
      const unit = Math.min(cellW, cellH);

      ctx.clearRect(0, 0, width, height);

      // 1. Quiet architectural grid matrix dots
      ctx.fillStyle = isDark ? "rgba(255, 255, 255, 0.085)" : "rgba(18, 19, 22, 0.085)";
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          ctx.beginPath();
          ctx.arc((c + 0.5) * cellW, (r + 0.5) * cellH, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Expanding eat ripple(s)
      const accentHex = isDark ? "#C99552" : "#B9823F";
      const accentRgb = isDark ? "201, 149, 82" : "185, 130, 63";
      for (let i = sim.ripples.length - 1; i >= 0; i--) {
        const rp = sim.ripples[i];
        if (isAnimating) rp.progress += 0.036;
        if (rp.progress >= 1) {
          sim.ripples.splice(i, 1);
          continue;
        }
        const cx = (rp.x + 0.5) * cellW;
        const cy = (rp.y + 0.5) * cellH;
        const rad = unit * (0.28 + rp.progress * 0.95);
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - rp.progress) * 0.65})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // 3. The Dot (Target food orb)
      const dotX = (sim.dot.x + 0.5) * cellW;
      const dotY = (sim.dot.y + 0.5) * cellH;
      const pulse = shouldReduceMotion ? 0 : Math.sin(now * 0.0055) * 0.5 + 0.5;

      // Soft outer halo ring around the dot
      ctx.beginPath();
      ctx.arc(dotX, dotY, unit * (0.34 + pulse * 0.1), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${accentRgb}, ${0.14 + pulse * 0.1})`;
      ctx.fill();

      // Core food dot
      ctx.beginPath();
      ctx.arc(dotX, dotY, unit * 0.24, 0, Math.PI * 2);
      ctx.fillStyle = accentHex;
      ctx.fill();

      // 4. Smoothly interpolated snake path
      const snakePts = sim.currSnake.map((seg, i) => {
        const prev = sim.prevSnake[Math.min(i, sim.prevSnake.length - 1)] || seg;
        return {
          x: (prev.x + (seg.x - prev.x) * t + 0.5) * cellW,
          y: (prev.y + (seg.y - prev.y) * t + 0.5) * cellH,
        };
      });

      // Draw connected spine from tail -> head with smooth opacity taper
      for (let i = snakePts.length - 1; i >= 1; i--) {
        const a = snakePts[i];
        const b = snakePts[i - 1];
        const ratio = 1 - i / Math.max(snakePts.length, 2);
        const alpha = 0.36 + ratio * 0.6;
        const thickness = unit * (0.36 + ratio * 0.22);

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = isDark
          ? `rgba(244, 244, 245, ${alpha})`
          : `rgba(18, 19, 22, ${alpha})`;
        ctx.lineWidth = thickness;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      // Draw rounded head + subtle directional eyes
      if (snakePts.length > 0) {
        const h = snakePts[0];
        const headR = unit * 0.32;
        ctx.beginPath();
        ctx.arc(h.x, h.y, headR, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? "#F4F4F5" : "#121316";
        ctx.fill();

        const dirVec = DIR_VECTORS[sim.dir];
        const perp = { x: -dirVec.y, y: dirVec.x };
        const eyeForward = headR * 0.3;
        const eyeSpread = headR * 0.42;
        const eyeR = Math.max(1.1, unit * 0.075);

        ctx.fillStyle = isDark ? "#09090B" : "#FAF9F6";
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.arc(
            h.x + dirVec.x * eyeForward + perp.x * eyeSpread * side,
            h.y + dirVec.y * eyeForward + perp.y * eyeSpread * side,
            eyeR,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }

      if (sim.resetFlash > 0) {
        sim.resetFlash = Math.max(0, sim.resetFlash - 0.05);
      }

      if (!shouldReduceMotion) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    animId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(animId);
      ro?.disconnect();
      themeObserver.disconnect();
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Interactive snake simulation. Click grid to place dot or use arrow keys to steer."
      className="mt-4 w-full max-w-[330px] rounded-xl bg-white dark:bg-[#0E0E10] border border-black/[0.08] dark:border-white/[0.09] p-3 shadow-[0_2px_10px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] outline-none focus-visible:ring-2 focus-visible:ring-[#B9823F]/50"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
              paused || shouldReduceMotion ? "bg-black/25 dark:bg-white/25" : "bg-emerald-500"
            }`}
            aria-hidden="true"
          />
          <span className="text-[11.5px] font-medium text-text-secondary truncate">
            {controlMode === "manual" ? "Manual steer" : "Random snake"}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className="text-[11px] font-medium text-text-muted tabular-nums px-1.5 py-0.5 rounded-md bg-[#F3F2EE] dark:bg-white/[0.05]"
            aria-live="polite"
            title="Dots eaten"
          >
            <span className="text-accent mr-1">●</span>
            {dotsEaten}
          </span>

          {!shouldReduceMotion && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume snake simulation" : "Pause snake simulation"}
              aria-pressed={!paused}
              title={paused ? "Resume" : "Pause"}
              className="w-6 h-6 rounded-md flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-black/[0.05] dark:hover:bg-white/[0.07] transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#B9823F]/50"
            >
              {paused ? <Play size={11} strokeWidth={2} /> : <Pause size={11} strokeWidth={2} />}
            </button>
          )}

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset snake simulation"
            title="Reset snake"
            className="w-6 h-6 rounded-md flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-black/[0.05] dark:hover:bg-white/[0.07] transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#B9823F]/50"
          >
            <RotateCcw size={11} strokeWidth={1.9} />
          </button>
        </div>
      </div>

      {/* Simulation Canvas */}
      <div className="rounded-lg bg-[#FAF9F6] dark:bg-[#070709] border border-black/[0.06] dark:border-white/[0.06] overflow-hidden">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className="block w-full aspect-[22/7] cursor-crosshair"
        />
      </div>

      {/* Subtle Hint */}
      <div className="mt-1.5 flex items-center justify-between text-[10.5px] text-text-muted">
        <span>Click grid to drop dot</span>
        <span>Arrows / WASD</span>
      </div>
    </div>
  );
}
