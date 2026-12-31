"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { careerNodes, type FieldId } from "@/content/career-graph";
import { fields } from "@/content/profile";
import { buildScene, facing, rotate, type SceneNode } from "@/lib/career-scene";
import { translate } from "@/lib/i18n";
import { site } from "@/lib/site";
import { useLanguage } from "./language-provider";
const accent = "122, 162, 255";
const white = "244, 245, 247";
const cycleMs = 2800;
export function CareerStory({ children }: { children: ReactNode }) {
  const language = useLanguage();
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const paused = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const scene = useMemo(
    () =>
      buildScene(
        careerNodes,
        fields.map((field) => ({
          id: field.id,
          label: translate(language, field.name),
        })),
        site.name,
      ),
    [language],
  );
  useEffect(() => {
    const story = root.current;
    const surface = canvas.current;
    const context = surface?.getContext("2d");
    if (!story || !surface || !context) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const words = [...story.querySelectorAll<HTMLElement>("[data-word]")];
    const chapters = [...story.querySelectorAll<HTMLElement>("[data-field]")];
    const cycle = words.map((word) => word.dataset.word as FieldId);
    const font = getComputedStyle(document.body).fontFamily;
    const glow = new Map<FieldId, number>();
    let width = 0;
    let height = 0;
    let chapter: FieldId | null = null;
    let active: FieldId = cycle[0];
    let yaw = -0.9;
    let pitch = 0.2;
    let clock = 0;
    let previous = 0;
    let frame = 0;
    let visible = true;
    const pointer = { x: 0, y: 0 };
    const activate = (next: FieldId) => {
      active = next;
      for (const word of words)
        word.toggleAttribute(
          "data-active",
          !chapter && word.dataset.word === next,
        );
      for (const item of chapters)
        item.toggleAttribute("data-active", item.dataset.field === chapter);
    };
    const readChapter = () => {
      const wide = window.innerWidth > 800;
      const line = window.innerHeight * (wide ? 0.55 : 0.72);
      const current = chapters.filter(
        (item) => item.getBoundingClientRect().top < line,
      );
      const next =
        (current.at(-1)?.dataset.field as FieldId | undefined) ?? null;
      if (next !== chapter) {
        chapter = next;
        activate(chapter ?? active);
        if (motion.matches) draw(0);
      }
    };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      width = surface.clientWidth;
      height = surface.clientHeight;
      surface.width = width * ratio;
      surface.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (motion.matches) draw(0);
    };
    const draw = (delta: number) => {
      const still = motion.matches;
      const wide = width > 800;
      const target = scene.nodes.find((node) => node.id === active)!;
      const aim = facing(target.position);
      const drift = still ? 0 : Math.sin(clock / 2600) * 0.16;
      const ease = still ? 1 : 1 - Math.exp(-delta / 520);
      const turn =
        ((aim.yaw + 0.5 + drift + pointer.x * 0.25 - yaw + Math.PI * 5) %
          (Math.PI * 2)) -
        Math.PI;
      yaw += turn * ease;
      pitch += (aim.pitch * 0.8 + pointer.y * 0.18 - pitch) * ease;
      for (const field of fields) {
        const value = glow.get(field.id) ?? 0;
        glow.set(
          field.id,
          value + ((field.id === active ? 1 : 0) - value) * ease,
        );
      }
      const radius = wide
        ? Math.min(height * 0.36, width * 0.25)
        : Math.min(height * 0.36, width * 0.34);
      const centerX = width * (wide ? 0.73 : 0.5);
      const centerY = height * 0.5;
      const project = (position: [number, number, number]) => {
        const [x, y, z] = rotate(position, yaw, pitch);
        const depth = 3.4 / (3.4 - z);
        return {
          x: centerX + x * radius * depth,
          y: centerY + y * radius * depth,
          z,
          depth,
        };
      };
      context.clearRect(0, 0, width, height);
      const halo = context.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        radius * 1.7,
      );
      halo.addColorStop(0, `rgba(${accent}, 0.2)`);
      halo.addColorStop(0.5, `rgba(${accent}, 0.06)`);
      halo.addColorStop(1, `rgba(${accent}, 0)`);
      context.fillStyle = halo;
      context.fillRect(0, 0, width, height);
      for (const dot of scene.shell) {
        const p = project(dot);
        context.fillStyle = `rgba(${accent}, ${0.07 + (p.z + 1.24) * 0.14})`;
        const size = p.depth * 1.05;
        context.fillRect(p.x, p.y, size, size);
      }
      const points = scene.nodes.map((node) => project(node.position));
      const strength = (ids: FieldId[]) =>
        Math.max(...ids.map((id) => glow.get(id) ?? 0));
      scene.edges.forEach((edge, index) => {
        const from = points[edge.from];
        const to = points[edge.to];
        const lit = strength(edge.fields);
        const near = (from.z + to.z + 2.4) / 4.8;
        context.strokeStyle = `rgba(${accent}, ${0.08 + near * 0.14 + lit * 0.6})`;
        context.lineWidth = 0.7 + lit * 0.9;
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.lineTo(to.x, to.y);
        context.stroke();
        if (lit > 0.4 && !still) {
          const step = (clock / 1500 + index * 0.37) % 1;
          context.fillStyle = `rgba(${white}, ${lit * Math.sin(step * Math.PI)})`;
          context.beginPath();
          context.arc(
            from.x + (to.x - from.x) * step,
            from.y + (to.y - from.y) * step,
            2.1,
            0,
            Math.PI * 2,
          );
          context.fill();
        }
      });
      const order = scene.nodes
        .map((node, index) => ({
          node,
          point: points[index],
          lit: node.kind === "core" ? 1 : strength(node.fields),
        }))
        .sort((a, b) => rank(b) - rank(a) || b.point.z - a.point.z);
      const taken: Box[] = order
        .filter(({ lit }) => lit > 0.45)
        .map(({ node, point, lit }) => {
          const size = radiusOf(node.kind, point.depth, lit) + 1;
          return [
            point.x - size,
            point.y - size,
            point.x + size,
            point.y + size,
          ];
        });
      for (const { node, point, lit } of order) {
        const size = radiusOf(node.kind, point.depth, lit);
        if (lit > 0.3) {
          context.fillStyle = `rgba(${accent}, ${lit * 0.18})`;
          context.beginPath();
          context.arc(point.x, point.y, size * 2.8, 0, Math.PI * 2);
          context.fill();
        }
        context.fillStyle =
          node.kind === "core" || lit > 0.5
            ? `rgb(${white})`
            : `rgba(${accent}, ${0.35 + (point.z + 1.24) * 0.22})`;
        context.beginPath();
        context.arc(point.x, point.y, size, 0, Math.PI * 2);
        context.fill();
      }
      for (const { node, point, lit } of order) {
        const size = radiusOf(node.kind, point.depth, lit);
        const opacity =
          node.kind === "field"
            ? 0.42 + lit * 0.58
            : node.kind === "core"
              ? 0.9
              : lit > 0.45
                ? lit * (node.kind === "work" ? 1 : 0.72)
                : 0;
        if (opacity < 0.1 || (node.kind === "field" && !wide && lit < 0.45))
          continue;
        const text =
          node.kind === "field" ? 15 : node.kind === "work" ? 14 : 12;
        context.font = `${node.kind === "tech" ? 450 : 560} ${text}px ${font}`;
        const length = context.measureText(node.label).width;
        const gap = size + 8;
        const box = [
          [point.x + gap, point.y],
          [point.x - gap - length, point.y],
          [point.x - length / 2, point.y - gap - text * 0.5],
          [point.x - length / 2, point.y + gap + text * 0.5],
        ]
          .map(([x, y]): Box => [x, y - text * 0.7, x + length, y + text * 0.7])
          .find(
            (b) =>
              b[0] > (wide ? width * 0.46 : 8) &&
              b[2] < width - 10 &&
              b[1] > 4 &&
              b[3] < height - 4 &&
              !taken.some(
                (t) => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1],
              ),
          );
        if (!box) continue;
        taken.push(box);
        context.fillStyle = `rgba(${white}, ${opacity})`;
        context.fillText(node.label, box[0], box[1] + text * 1.05);
      }
    };
    const tick = (time: number) => {
      const delta = Math.min(time - (previous || time), 60);
      previous = time;
      if (visible && !paused.current && !motion.matches) {
        const before = Math.floor(clock / cycleMs);
        clock += delta;
        const beat = Math.floor(clock / cycleMs);
        if (!chapter && beat !== before) activate(cycle[beat % cycle.length]);
        draw(delta);
      }
      frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX / window.innerWidth - 0.5;
      pointer.y = event.clientY / window.innerHeight - 0.5;
    };
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const size = new ResizeObserver(resize);
    activate(active);
    readChapter();
    sight.observe(story);
    size.observe(surface);
    window.addEventListener("scroll", readChapter, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      sight.disconnect();
      size.disconnect();
      window.removeEventListener("scroll", readChapter);
      window.removeEventListener("pointermove", move);
    };
  }, [scene]);
  const label = translate(
    language,
    isPaused ? "Play animation" : "Pause animation",
  );
  return (
    <div className="story" ref={root}>
      <div className="story-track">
        <div className="story-stage">
          <canvas ref={canvas} aria-hidden="true" />
          <button
            type="button"
            className="story-pause"
            aria-label={label}
            title={label}
            onClick={() => {
              paused.current = !isPaused;
              setIsPaused(!isPaused);
            }}
          >
            {isPaused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}
type Box = [number, number, number, number];
function radiusOf(kind: SceneNode["kind"], depth: number, lit: number) {
  const base = { core: 7, field: 6, work: 4.5, tech: 2.8 }[kind];
  return base * depth * (0.75 + lit * 0.45);
}
function rank({ node, lit }: { node: { kind: string }; lit: number }) {
  return lit * 4 + (node.kind === "field" ? 3 : node.kind === "work" ? 2 : 0);
}
