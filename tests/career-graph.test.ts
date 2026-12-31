import { describe, expect, it } from "vitest";
import { careerNodes } from "../src/content/career-graph";
import { experience, fields } from "../src/content/profile";
import { projects } from "../src/content/projects";
import { buildScene, facing, rotate } from "../src/lib/career-scene";
const scene = buildScene(
  careerNodes,
  fields.map((field) => ({ id: field.id, label: field.name })),
  "Marcus Girolneto",
);
describe("career graph", () => {
  it("only claims technologies stated in the experience or the projects", () => {
    const stated = new Set([
      ...experience.flatMap((job) => job.stack.split(" · ")),
      ...projects.flatMap((project) => project.tags),
    ]);
    expect(
      careerNodes.flatMap((node) => node.tech).filter((t) => !stated.has(t)),
    ).toEqual([]);
  });
  it("gives every field at least one place where the work happened", () => {
    for (const field of fields)
      expect(
        careerNodes.some((node) => node.fields.includes(field.id)),
        field.id,
      ).toBe(true);
  });
  it("turns each field to face the visitor", () => {
    for (const field of fields) {
      const { position } = scene.nodes.find((node) => node.id === field.id)!;
      const { yaw, pitch } = facing(position);
      const [x, y, z] = rotate(position, yaw, pitch);
      expect(Math.abs(x)).toBeLessThan(1e-9);
      expect(Math.abs(y)).toBeLessThan(1e-9);
      expect(z).toBeGreaterThan(0.7);
    }
  });
});
