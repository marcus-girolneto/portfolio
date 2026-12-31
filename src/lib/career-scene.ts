import type { CareerNode, FieldId } from "@/content/career-graph";
type Vector = [number, number, number];
type Kind = "core" | "field" | "work" | "tech";
export type SceneNode = {
  id: string;
  label: string;
  kind: Kind;
  position: Vector;
  fields: FieldId[];
};
export type SceneEdge = { from: number; to: number; fields: FieldId[] };
export type Scene = {
  nodes: SceneNode[];
  edges: SceneEdge[];
  shell: Vector[];
};
const golden = Math.PI * (3 - Math.sqrt(5));
function spherePoint(index: number, count: number): Vector {
  const y = 1 - ((index + 0.5) / count) * 2;
  const radius = Math.sqrt(1 - y * y);
  return [
    Math.cos(index * golden) * radius,
    y,
    Math.sin(index * golden) * radius,
  ];
}
function scale(v: Vector, length: number): Vector {
  const size = Math.hypot(...v) || 1;
  return [
    (v[0] / size) * length,
    (v[1] / size) * length,
    (v[2] / size) * length,
  ];
}
function mean(vectors: Vector[]): Vector {
  return [0, 1, 2].map(
    (axis) => vectors.reduce((sum, v) => sum + v[axis], 0) / vectors.length,
  ) as Vector;
}
function jitter(v: Vector, seed: number, amount: number): Vector {
  return [
    v[0] + Math.sin(seed * 12.9) * amount,
    v[1] + Math.sin(seed * 78.2) * amount,
    v[2] + Math.sin(seed * 37.7) * amount,
  ];
}
function spread(nodes: SceneNode[], gap: number) {
  const moving = nodes.filter((node) => node.kind !== "core");
  const radii = moving.map((node) => Math.hypot(...node.position));
  for (let pass = 0; pass < 80; pass++)
    for (let a = 0; a < moving.length; a++)
      for (let b = a + 1; b < moving.length; b++) {
        const from = scale(moving[a].position, 1);
        const to = scale(moving[b].position, 1);
        const away = from.map((value, axis) => value - to[axis]) as Vector;
        const distance = Math.hypot(...away);
        if (distance >= gap) continue;
        const push = scale(away, (gap - distance) * 0.25);
        moving[a].position = scale(
          from.map((value, axis) => value + push[axis]) as Vector,
          radii[a],
        );
        moving[b].position = scale(
          to.map((value, axis) => value - push[axis]) as Vector,
          radii[b],
        );
      }
}
export function buildScene(
  career: CareerNode[],
  fields: { id: FieldId; label: string }[],
  name: string,
): Scene {
  const nodes: SceneNode[] = [
    {
      id: "core",
      label: name,
      kind: "core",
      position: [0, 0, 0],
      fields: fields.map((field) => field.id),
    },
  ];
  const edges: SceneEdge[] = [];
  const position = new Map(
    fields.map((field, index) => [
      field.id,
      scale(spherePoint(index, fields.length), 0.72),
    ]),
  );
  for (const field of fields) {
    edges.push({ from: 0, to: nodes.length, fields: [field.id] });
    nodes.push({
      id: field.id,
      label: field.label,
      kind: "field",
      position: position.get(field.id)!,
      fields: [field.id],
    });
  }
  const indexOf = (id: string) => nodes.findIndex((node) => node.id === id);
  career.forEach((item, seed) => {
    const anchor = mean(item.fields.map((id) => position.get(id)!));
    const index = nodes.length;
    nodes.push({
      id: item.name,
      label: item.name,
      kind: "work",
      position: scale(jitter(anchor, seed + 1, 0.42), 1.02),
      fields: item.fields,
    });
    for (const id of item.fields)
      edges.push({ from: indexOf(id), to: index, fields: [id] });
  });
  const technologies = [...new Set(career.flatMap((item) => item.tech))];
  technologies.forEach((tech, seed) => {
    const users = career.filter((item) => item.tech.includes(tech));
    const anchor = mean(
      users.map((item) => nodes[indexOf(item.name)].position),
    );
    const index = nodes.length;
    nodes.push({
      id: `tech:${tech}`,
      label: tech,
      kind: "tech",
      position: scale(jitter(anchor, seed + 21, 0.5), 1.24),
      fields: [...new Set(users.flatMap((item) => item.fields))],
    });
    for (const item of users)
      edges.push({
        from: indexOf(item.name),
        to: index,
        fields: item.fields,
      });
  });
  spread(nodes, 0.52);
  return {
    nodes,
    edges,
    shell: Array.from({ length: 720 }, (_, index) =>
      scale(spherePoint(index, 720), 1.24),
    ),
  };
}
export function facing(position: Vector) {
  const [x, y, z] = position;
  return { yaw: -Math.atan2(x, z), pitch: Math.atan2(y, Math.hypot(x, z)) };
}
export function rotate([x, y, z]: Vector, yaw: number, pitch: number): Vector {
  const x1 = x * Math.cos(yaw) + z * Math.sin(yaw);
  const z1 = z * Math.cos(yaw) - x * Math.sin(yaw);
  return [
    x1,
    y * Math.cos(pitch) - z1 * Math.sin(pitch),
    z1 * Math.cos(pitch) + y * Math.sin(pitch),
  ];
}
