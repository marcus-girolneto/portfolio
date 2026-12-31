import type { ReactNode } from "react";
const lanes = [30, 70, 110, 150, 190];
const ring = [
  [280, 28],
  [375, 92],
  [338, 194],
  [222, 194],
  [185, 92],
];
const retries = [40, 90, 170, 300, 510];
const figures: Record<string, ReactNode> = {
  rolecall: [0, 1, 2].flatMap((row) =>
    [0, 1, 2, 3, 4, 5].map((column) => (
      <rect
        key={`${row}-${column}`}
        x={72 + column * 72}
        y={24 + row * 62}
        width={56}
        height={46}
        rx={6}
        className={row === 1 && column === 4 ? "fig-bad fig-pulse" : "fig-cell"}
        style={{ animationDelay: `${(row * 6 + column) * 0.16}s` }}
      />
    )),
  ),
  "constellation-gate": (
    <>
      <path d="M280 8V212" className="fig-strong" />
      {lanes.map((y, index) => {
        const blocked = index === 1 || index === 3;
        return (
          <g key={y}>
            <path d={`M20 ${y}H${blocked ? 268 : 540}`} className="fig-line" />
            <circle
              cx={20}
              cy={y}
              r={6}
              className={blocked ? "fig-bad fig-block" : "fig-dot fig-pass"}
              style={{ animationDelay: `${index * -0.9}s` }}
            />
          </g>
        );
      })}
    </>
  ),
  "distributed-protocol": (
    <>
      {ring.flatMap(([x, y], a) =>
        ring
          .slice(a + 1)
          .map(([x2, y2], b) => (
            <path
              key={`${a}-${b}`}
              d={`M${x} ${y}L${x2} ${y2}`}
              className="fig-line"
            />
          )),
      )}
      {ring.map(([x, y], index) => (
        <g key={x + y}>
          <circle cx={x} cy={y} r={16} className="fig-hollow" />
          <circle
            cx={x}
            cy={y}
            r={8}
            className="fig-dot fig-agree"
            style={{ animationDelay: `${index * 0.35}s` }}
          />
        </g>
      ))}
    </>
  ),
  akibo: (
    <>
      <path
        d="M40 60h150a14 14 0 0 1 14 14v52a14 14 0 0 1-14 14H84l-26 24v-24H40a14 14 0 0 1-14-14V74a14 14 0 0 1 14-14Z"
        className="fig-hollow"
      />
      <path d="M50 88h124M50 112h78" className="fig-strong" />
      {[34, 90, 146].map((y, index) => (
        <g key={y}>
          <path
            d={`M212 100C260 100 260 ${y + 20} 306 ${y + 20}`}
            className="fig-line"
          />
          <g
            className="fig-arrive"
            style={{ animationDelay: `${index * 0.5}s` }}
          >
            <rect
              x={310}
              y={y}
              width={220}
              height={40}
              rx={7}
              className="fig-cell-static"
            />
            <circle cx={332} cy={y + 20} r={6} className="fig-dot" />
            <path
              d={`M352 ${y + 20}h${[70, 96, 54][index]}M${[478, 462, 486][index]} ${y + 20}H514`}
              className="fig-strong"
            />
          </g>
        </g>
      ))}
    </>
  ),
  arconta: (
    <>
      <rect
        x={170}
        y={10}
        width={220}
        height={200}
        rx={8}
        className="fig-hollow"
      />
      {[40, 68, 96, 124, 152, 180].map((y, index) => (
        <path
          key={y}
          d={`M194 ${y}h${[120, 90, 134, 104, 128, 76][index]}M346 ${y}h20`}
          className={index === 3 ? "fig-bad-line" : "fig-line fig-thick"}
        />
      ))}
      <g className="fig-scan">
        <path d="M140 22H420" className="fig-strong" />
        <circle cx={140} cy={22} r={5} className="fig-dot" />
        <circle cx={420} cy={22} r={5} className="fig-dot" />
      </g>
    </>
  ),
  hookrelay: (
    <>
      <path d="M20 170H540" className="fig-line" />
      {retries.slice(1).map((x, index) => {
        const from = retries[index];
        return (
          <path
            key={x}
            d={`M${from} 170Q${(from + x) / 2} ${170 - (x - from) * 1.35} ${x} 170`}
            pathLength={1}
            className="fig-trace"
            style={{ animationDelay: `${index * 0.7}s` }}
          />
        );
      })}
      {retries.map((x, index) => (
        <circle
          key={x}
          cx={x}
          cy={170}
          r={index === 4 ? 11 : 7}
          className={index === 4 ? "fig-dot" : "fig-bad"}
        />
      ))}
    </>
  ),
  witness: (
    <>
      {[1, 2, 4].flatMap((count, level) =>
        Array.from({ length: count * 2 }, (_, child) => {
          const x = (n: number, total: number) => (560 / total) * (n + 0.5);
          const proof = child === [1, 2, 5][level];
          return (
            <path
              key={`${level}-${child}`}
              d={`M${x(child, count * 2)} ${84 + level * 60}L${x(Math.floor(child / 2), count)} ${24 + level * 60}`}
              pathLength={1}
              className={proof ? "fig-trace" : "fig-line"}
              style={
                proof ? { animationDelay: `${(2 - level) * 0.7}s` } : undefined
              }
            />
          );
        }),
      )}
      {[1, 2, 4, 8].flatMap((count, level) =>
        Array.from({ length: count }, (_, index) => (
          <circle
            key={`${level}-${index}`}
            cx={(560 / count) * (index + 0.5)}
            cy={24 + level * 60}
            r={level ? 6 : 10}
            className={index === [0, 1, 2, 5][level] ? "fig-dot" : "fig-hollow"}
          />
        )),
      )}
    </>
  ),
  ledger: (
    <>
      <path d="M280 8V212" className="fig-line" />
      {[
        [96, 14, 44],
        [168, 66, 44],
        [120, 118, 44],
      ].map(([width, y, height], index) => (
        <rect
          key={y}
          x={264 - width}
          y={y}
          width={width}
          height={height}
          rx={4}
          className="fig-cell-static fig-grow-left"
          style={{ animationDelay: `${index * 0.4}s` }}
        />
      ))}
      {[
        [216, 14, 44],
        [168, 66, 44],
      ].map(([width, y, height], index) => (
        <rect
          key={y}
          x={296}
          y={y}
          width={width}
          height={height}
          rx={4}
          className="fig-fill fig-grow-right"
          style={{ animationDelay: `${index * 0.4}s` }}
        />
      ))}
      <path d="M96 192H264M296 192H464" className="fig-strong" />
    </>
  ),
};
export function ProjectFigure({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 560 220"
      className="project-figure"
      fill="none"
      aria-hidden="true"
    >
      {figures[name]}
    </svg>
  );
}
