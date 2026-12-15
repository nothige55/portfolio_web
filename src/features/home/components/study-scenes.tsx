"use client";

// 홈 스터디 카드용 미니 장면. 각 스터디의 판정 로직을 코드로 단순화해 그린다.
// 루프 4초. playing=false나 reduced-motion이면 negative delay로 "핵심 순간" 프레임에 멈춘다.
// transform/opacity만 움직이고, 키프레임 이름은 전부 ss- 접두사다.

import { ChevronDown } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

type SceneProps = { playing: boolean };

const BRAND = "#0070c9";
const DANGER = "#e5484d";
const MOVE = "cubic-bezier(0.77,0,0.175,1)";

// [퍼센트, css][] -> @keyframes. 구간 이징은 시작 키프레임의 timing 값으로 고른다.
type Stops = readonly (readonly [number, string])[];
const kf = (name: string, stops: Stops) =>
  `@keyframes ${name}{${stops.map(([p, css]) => `${p}%{${css}}`).join("")}}`;
const on = (name: string, at: number, off = 95) =>
  kf(name, [
    [0, "opacity:0"],
    [at, "opacity:0"],
    [at + 1.5, "opacity:1"],
    [off, "opacity:1"],
    [off + 1, "opacity:0"],
    [100, "opacity:0"],
  ]);
// at~to 구간에만 보였다 사라지는 표시
const pulse = (name: string, at: number, to: number, peak = 1) =>
  kf(name, [
    [0, "opacity:0"],
    [at, "opacity:0"],
    [at + 2, `opacity:${peak}`],
    [to, `opacity:${peak}`],
    [to + 2, "opacity:0"],
    [100, "opacity:0"],
  ]);

// 트리 DnD: 포인터 y에 따른 고스트 위치(행 5 기준 상대 px)
const GY = { front: -67, inside: -56, back: -45 };
const ghostAt = (y: number, extra = "") => `transform:translateY(${y}px) scale(1.02);opacity:1;${extra}`;

// 손 각도 격자: 칸을 채우는 순서와 시각(%)
const HC_FILLS = [
  { r: 0, c: 4, one: 12, full: 18 },
  { r: 0, c: 3, one: 30, full: 36 },
  { r: 0, c: 2, one: 46, full: 52 },
  { r: 0, c: 1, one: 62, full: 68 },
] as const;
const HC_COUNT_AT = HC_FILLS.flatMap((f) => [f.one, f.full]);

const css = [
  `.ss-root{--ss-state:running}`,
  // 장면 안 모든 애니메이션이 공유하는 루프 설정
  `.ss-a{animation-duration:4s;animation-iteration-count:infinite;animation-timing-function:cubic-bezier(0.23,1,0.32,1);animation-delay:var(--ss-delay);animation-play-state:var(--ss-state);animation-fill-mode:both}`,
  `@media (prefers-reduced-motion:reduce){.ss-root{--ss-state:paused !important}}`,

  // ── tree-dnd ──
  kf("ss-td-ghost", [
    [0, "transform:translateY(0) scale(1);opacity:0"],
    [6, "transform:translateY(0) scale(1);opacity:0"],
    [12, ghostAt(0) + `animation-timing-function:${MOVE}`],
    [28, ghostAt(GY.front)],
    [40, ghostAt(GY.front) + `animation-timing-function:${MOVE}`],
    [46, ghostAt(GY.inside)],
    [56, ghostAt(GY.inside) + `animation-timing-function:${MOVE}`],
    [62, ghostAt(GY.back)],
    [72, ghostAt(GY.back) + `animation-timing-function:${MOVE}`],
    [80, ghostAt(0)],
    [90, ghostAt(0)],
    [95, "transform:translateY(0) scale(1);opacity:0"],
    [100, "transform:translateY(0) scale(1);opacity:0"],
  ]),
  kf("ss-td-row5", [
    [0, "opacity:1"],
    [8, "opacity:1"],
    [14, "opacity:.3"],
    [90, "opacity:.3"],
    [96, "opacity:1"],
  ]),
  pulse("ss-td-bands", 18, 78),
  pulse("ss-td-line1", 24, 38),
  pulse("ss-td-line2", 60, 72),
  pulse("ss-td-inside", 44, 56),
  // 구역별 강조: 포인터가 지나는 구역만 진하게
  pulse("ss-td-bandA", 24, 38, 0.34),
  pulse("ss-td-bandB", 44, 56, 0.16),
  pulse("ss-td-bandC", 60, 72, 0.34),
  pulse("ss-td-b1", 24, 38),
  pulse("ss-td-b2", 44, 56),
  pulse("ss-td-b3", 60, 72),
  pulse("ss-td-b4", 78, 90),

  // ── breadcrumb ──
  // 선형 스크롤. 라벨 행(28px)이 위 경계를 넘는 시각: 8월 13일 26%, 서귀포 64%, 8월 14일 70%
  kf("ss-bc-list", [
    [0, "transform:translateY(-28px);opacity:1;animation-timing-function:linear"],
    [8, "transform:translateY(-28px);animation-timing-function:linear"],
    [26, "transform:translateY(-56px);animation-timing-function:linear"],
    [34, "transform:translateY(-70px)"],
    [46, "transform:translateY(-70px);animation-timing-function:linear"],
    [64, "transform:translateY(-168px);animation-timing-function:linear"],
    [70, "transform:translateY(-196px);animation-timing-function:linear"],
    [78, "transform:translateY(-208px)"],
    [92, "transform:translateY(-208px);opacity:1"],
    [94, "transform:translateY(-208px);opacity:0"],
    [95, "transform:translateY(-28px);opacity:0"],
    [100, "transform:translateY(-28px);opacity:1"],
  ]),
  // 알약: 라벨이 경계를 넘는 시각에 맞춰 크로스페이드 + 2px 슬라이드
  ...(
    [
      ["P0", [[0, 1], [26, 1], [29, 0]]],
      ["P1", [[0, 0], [26, 0], [29, 1], [64, 1], [67, 0]]],
      ["P2", [[0, 0], [64, 0], [67, 1], [70, 1], [73, 0]]],
      ["P3", [[0, 0], [70, 0], [73, 1], [92, 1], [94, 0]]],
    ] as const
  ).map(([id, pts]) => {
    const st = (v: number, last: boolean) =>
      v ? "opacity:1;transform:translateY(0)" : `opacity:0;transform:translateY(${last ? -2 : 2}px)`;
    // 사라질 때는 위로(-2px), 나타날 때는 아래에서(+2px)
    const stops: [number, string][] = pts.map(([p, v], i) => [p, st(v, i > 0 && v === 0 && pts[i - 1][1] === 1)]);
    // 루프 끝에서 P0만 다시 나타난다
    return kf(`ss-bc-${id}`, [...stops, ...(id === "P0" ? ([[95, st(0, true)], [100, st(1, false)]] as const) : ([[100, st(0, true)]] as const))]);
  }),

  // ── hand-coverage ──
  kf("ss-hc-group", [
    [0, "opacity:1"],
    [92, "opacity:1"],
    [95, "opacity:0"],
    [97, "opacity:0"],
    [100, "opacity:1"],
  ]),
  // 커서(0~100%는 격자 박스 대비). 각 칸 중심으로 이동하고, 마지막에 왼쪽 한계 밖으로 나간다.
  kf("ss-hc-cur", [
    [0, "transform:translate(90%,50%);animation-timing-function:" + MOVE],
    [4, "transform:translate(90%,50%);animation-timing-function:" + MOVE],
    [10, "transform:translate(90%,16.7%)"],
    [22, "transform:translate(90%,16.7%);animation-timing-function:" + MOVE],
    [28, "transform:translate(70%,16.7%)"],
    [38, "transform:translate(70%,16.7%);animation-timing-function:" + MOVE],
    [44, "transform:translate(50%,16.7%)"],
    [54, "transform:translate(50%,16.7%);animation-timing-function:" + MOVE],
    [60, "transform:translate(30%,16.7%)"],
    [70, "transform:translate(30%,16.7%);animation-timing-function:" + MOVE],
    [78, "transform:translate(-4%,16.7%)"],
    [92, "transform:translate(-4%,16.7%)"],
    [100, "transform:translate(-4%,16.7%)"],
  ]),
  // 카운터: 줄 높이 20px의 세로 띠를 steps로 넘긴다(10 -> 18)
  kf("ss-hc-strip", [
    [0, "transform:translateY(0)"],
    ...HC_COUNT_AT.flatMap((p, i): [number, string][] => [
      [p - 0.1, `transform:translateY(${-20 * i}px)`],
      [p, `transform:translateY(${-20 * (i + 1)}px)`],
    ]),
    [95, `transform:translateY(${-20 * HC_COUNT_AT.length}px)`],
    [96, "transform:translateY(0)"],
    [100, "transform:translateY(0)"],
  ]),
  ...HC_FILLS.flatMap((f, i) => [
    // 1장 표시는 2장이 차면 걷어, 두 글자가 겹쳐 보이지 않게 한다
    kf(`ss-hc-one${i}`, [
      [0, "opacity:0"],
      [f.one, "opacity:0"],
      [f.one + 1.5, "opacity:1"],
      [f.full, "opacity:1"],
      [f.full + 1.5, "opacity:0"],
      [100, "opacity:0"],
    ]),
    on(`ss-hc-full${i}`, f.full),
  ]),
  // 한계 밖: 테두리만 깜빡
  kf("ss-hc-limit", [
    [0, "opacity:0"],
    [74, "opacity:0"],
    [77, "opacity:1"],
    [81, "opacity:.25"],
    [85, "opacity:1"],
    [89, "opacity:.25"],
    [92, "opacity:1"],
    [94, "opacity:0"],
    [100, "opacity:0"],
  ]),
  pulse("ss-hc-chip", 76, 92),
].join("");

function SceneStyles() {
  // href+precedence: React가 장면이 여러 개여도 style 하나로 합친다
  return (
    <style href="ss-scenes" precedence="default">
      {css}
    </style>
  );
}

function Stage({ playing, pause, children }: SceneProps & { pause: number; children: ReactNode }) {
  return (
    <div
      // 재생 여부가 바뀌면 다시 마운트해, 멈출 때 핵심 순간으로 돌아가고 재생도 거기서 시작한다
      key={String(playing)}
      aria-hidden="true"
      className="ss-root absolute inset-0 flex items-center justify-center overflow-hidden bg-[#eef2f7] [container-type:size]"
      style={
        {
          "--ss-state": playing ? "running" : "paused",
          "--ss-delay": `${-pause}s`,
        } as CSSProperties
      }
    >
      <SceneStyles />
      {/* 펼친 카드(컨테이너 600px 안팎)에서는 zoom으로 1.3배: transform과 달리 글자가 다시 래스터화돼 선명하다 */}
      <div className="flex items-center justify-center @min-[560px]:[zoom:1.3]">{children}</div>
    </div>
  );
}

// 애니메이션 요소: 이름만 바꿔 공유 설정(.ss-a)을 쓴다
const a = (name: string, extra?: CSSProperties): { className: string; style: CSSProperties } => ({
  className: "ss-a",
  style: { animationName: name, ...extra },
});

// ── 실제 데모(planner-node-icons)를 단순화한 아이콘 ──
function FolderIcon() {
  return (
    <svg width={16} height={16} viewBox="4 8 40 32" className="shrink-0">
      <path fill="#FFA000" d="M40 12H22l-4-4H8a4 4 0 0 0-4 4v8h40v-4a4 4 0 0 0-4-4Z" />
      <path fill="#FFA000" d="M40 12H8a4 4 0 0 0-4 4v20a4 4 0 0 0 4 4h32a4 4 0 0 0 4-4V16a4 4 0 0 0-4-4Z" />
    </svg>
  );
}
function CalendarIcon({ n, color }: { n: number; color: string }) {
  return (
    <svg width={16} height={16} viewBox="5 3 38 39" className="shrink-0">
      <path fill="#EDF5FF" d="M5 38V14h38v24a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z" />
      <path fill={color} d="M43 10v6H5v-6a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4Z" />
      <g fill="#37474F">
        <circle cx="33" cy="10" r="3" />
        <circle cx="15" cy="10" r="3" />
      </g>
      <text x="24" y="30" fill="#37474F" fontSize="20" fontWeight="700" textAnchor="middle" dominantBaseline="middle">
        {n}
      </text>
    </svg>
  );
}
function PinIcon({ n, color }: { n: number; color: string }) {
  return (
    <svg width={16} height={16} viewBox="0 0 384 512" className="shrink-0">
      <path
        fill={color}
        d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0Z"
      />
      <text x="192" y="224" fill="#FFFFFF" fontSize="320" fontWeight="700" textAnchor="middle" dominantBaseline="middle">
        {n}
      </text>
    </svg>
  );
}

type Node = {
  kind: "folder" | "day" | "pin";
  name: string;
  depth: number;
  n?: number;
  color?: string;
};
const RED = "#F44336";
const GREEN = "#4CAF50";
const BLUE = "#2196F3";

function NodeIcon({ node }: { node: Node }) {
  if (node.kind === "folder") return <FolderIcon />;
  if (node.kind === "day") return <CalendarIcon n={node.n ?? 1} color={node.color ?? RED} />;
  return <PinIcon n={node.n ?? 1} color={node.color ?? "#9D9D9D"} />;
}

const ROW = 28;
const rowCls = "flex items-center text-[13px] leading-none font-medium text-slate-900";

function Row({ node }: { node: Node }) {
  return (
    <div className={rowCls} style={{ height: ROW, paddingLeft: 4 + node.depth * 10 }}>
      <span className="flex w-3 shrink-0 justify-end text-slate-400">
        {node.kind !== "pin" ? <ChevronDown className="size-3" /> : null}
      </span>
      <span className="ml-1 flex min-w-0 items-center gap-1.5">
        <NodeIcon node={node} />
        <span className="truncate">{node.name}</span>
      </span>
    </div>
  );
}

const panel = "relative rounded-lg bg-white shadow-sm ring-1 ring-black/5";
const panelW = { width: "min(calc(100cqw - 8px), 300px)" };

// ── 1. 트리 DnD 판정 ──
const TD_ROWS: Node[] = [
  { kind: "folder", name: "제주도", depth: 0 },
  { kind: "day", name: "8월 12일", depth: 1, n: 1, color: RED },
  { kind: "pin", name: "공항", depth: 2, n: 1, color: RED },
  { kind: "day", name: "8월 13일", depth: 1, n: 2, color: GREEN },
  { kind: "pin", name: "이호테우", depth: 2, n: 1, color: GREEN },
  { kind: "pin", name: "동문시장", depth: 2, n: 2, color: GREEN },
];
const TARGET_TOP = 3 * ROW;
const brandBg = { backgroundColor: BRAND };

export function TreeDndScene({ playing }: SceneProps) {
  return (
    <Stage playing={playing} pause={1.32}>
      <div className={`${panel} p-1`} style={panelW}>
        <div className="relative" style={{ height: ROW * TD_ROWS.length }}>
          {TD_ROWS.map((node, i) =>
            i === 5 ? (
              <div key={node.name} {...a("ss-td-row5")}>
                <Row node={node} />
              </div>
            ) : (
              <Row key={node.name} node={node} />
            ),
          )}

          {/* 판정 띠: 대상 행의 위 1/4 앞, 가운데 안, 아래 1/4 뒤 */}
          <div className="absolute inset-x-0" style={{ top: TARGET_TOP, height: ROW }}>
            <div className="ss-a absolute inset-0 overflow-hidden rounded-sm" style={{ animationName: "ss-td-bands" }}>
              <div className="absolute inset-x-0 top-0 h-[25%] border-b border-dashed border-[#0070c9]/40" style={{ backgroundColor: "#0070c91a" }} />
              <div className="absolute inset-x-0 bottom-0 h-[25%] border-t border-dashed border-[#0070c9]/40" style={{ backgroundColor: "#0070c91a" }} />
            </div>
            <div className="ss-a absolute inset-x-0 top-0 h-[25%] rounded-t-sm" style={{ ...brandBg, animationName: "ss-td-bandA" }} />
            <div className="ss-a absolute inset-x-0 top-[25%] h-[50%]" style={{ ...brandBg, animationName: "ss-td-bandB" }} />
            <div className="ss-a absolute inset-x-0 bottom-0 h-[25%] rounded-b-sm" style={{ ...brandBg, animationName: "ss-td-bandC" }} />
            {/* 안: 대상 행 테두리 */}
            <div
              className="ss-a absolute inset-0 rounded-sm border-2"
              style={{ borderColor: BRAND, animationName: "ss-td-inside" }}
            />
          </div>

          {/* 앞/뒤 삽입선 */}
          {[
            { y: TARGET_TOP, name: "ss-td-line1" },
            { y: TARGET_TOP + ROW, name: "ss-td-line2" },
          ].map((l) => (
            <div
              key={l.name}
              className="ss-a absolute right-0 left-[26px] h-0.5 -translate-y-1/2 rounded-full"
              style={{ ...brandBg, top: l.y, animationName: l.name }}
            >
              <span className="absolute -top-[3px] -left-1 size-2 rounded-full border-2 bg-white" style={{ borderColor: BRAND }} />
            </div>
          ))}

          {/* 끌리는 행 */}
          <div
            className="ss-a absolute right-1 flex items-center rounded-md bg-white px-2 text-[13px] leading-none font-medium text-slate-900 shadow-lg ring-1 ring-black/10"
            style={{ top: ROW * 5, height: ROW, animationName: "ss-td-ghost" }}
          >
            {/* 좁은 폭에서는 대상 행 라벨을 가리지 않게 번호 핀만 남긴다 */}
            <span className="flex items-center gap-1.5">
              <PinIcon n={2} color={GREEN} />
              <span className="hidden @min-[260px]:inline">동문시장</span>
            </span>
            <span className="absolute top-1/2 -left-1 size-2.5 -translate-y-1/2 rounded-full ring-2 ring-white" style={brandBg} />
            <span className="ss-a absolute inset-0 rounded-md ring-2" style={{ ["--tw-ring-color" as string]: DANGER, animationName: "ss-td-b4" }} />
          </div>
        </div>

        {/* 판정 결과 */}
        {(
          [
            ["앞", "ss-td-b1"],
            ["안", "ss-td-b2"],
            ["뒤", "ss-td-b3"],
          ] as const
        ).map(([t, name]) => (
          <span
            key={t}
            className="ss-a absolute top-2 right-2 rounded px-1.5 py-1 text-[13px] leading-none font-semibold"
            style={{ backgroundColor: "#eaf5ff", color: BRAND, animationName: name }}
          >
            {t}
          </span>
        ))}
        <span
          className="ss-a absolute top-2 right-2 rounded px-1.5 py-1 text-[13px] leading-none font-semibold"
          style={{ backgroundColor: "#fdecec", color: "#c2272d", animationName: "ss-td-b4" }}
        >
          불가
        </span>
      </div>
    </Stage>
  );
}

// ── 2. 스크롤 문맥 breadcrumb ──
const BC_ROWS: Node[] = [
  { kind: "folder", name: "제주도", depth: 0 },
  { kind: "day", name: "8월 13일", depth: 1, n: 2, color: GREEN },
  { kind: "pin", name: "이호테우", depth: 2, n: 1, color: GREEN },
  { kind: "pin", name: "동문시장", depth: 2, n: 2, color: GREEN },
  { kind: "pin", name: "성산일출봉", depth: 2, n: 3, color: GREEN },
  { kind: "folder", name: "서귀포", depth: 0 },
  { kind: "day", name: "8월 14일", depth: 1, n: 3, color: BLUE },
  { kind: "pin", name: "올레시장", depth: 2, n: 1, color: BLUE },
  { kind: "pin", name: "천지연폭포", depth: 2, n: 2, color: BLUE },
  { kind: "pin", name: "정방폭포", depth: 2, n: 3, color: BLUE },
  { kind: "pin", name: "쇠소깍", depth: 2, n: 4, color: BLUE },
  { kind: "pin", name: "중문해변", depth: 2, n: 5, color: BLUE },
];
const PILLS: { id: string; path: Node[] }[] = [
  { id: "P0", path: [BC_ROWS[0]] },
  { id: "P1", path: [BC_ROWS[0], BC_ROWS[1]] },
  { id: "P2", path: [BC_ROWS[5]] },
  { id: "P3", path: [BC_ROWS[5], BC_ROWS[6]] },
];

export function BreadcrumbScene({ playing }: SceneProps) {
  return (
    <Stage playing={playing} pause={3.12}>
      <div className={`${panel} overflow-hidden`} style={{ ...panelW, height: 30 + ROW * 4 }}>
        <div className="absolute inset-x-0 top-[30px] bottom-0 overflow-hidden">
          <div {...a("ss-bc-list")}>
            {BC_ROWS.map((n) => (
              <Row key={n.name} node={n} />
            ))}
          </div>
          {/* 잘린 줄이 자연스럽게 사라지도록 위아래에 창 배경색 페이드 */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[18px] bg-gradient-to-b from-white to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[18px] bg-gradient-to-t from-white to-transparent" />
        </div>
        {/* 고정 경로 막대: 라벨 행이 막대 아래 경계를 넘는 순간에만 내용이 바뀐다 */}
        <div className="absolute inset-x-0 top-0 z-10 h-[30px] border-b border-slate-200 bg-white">
          {PILLS.map(({ id, path }) => (
            <div
              key={id}
              {...a(`ss-bc-${id}`)}
              className="ss-a absolute top-1 left-2 flex h-[22px] items-center gap-1 rounded-full bg-[#eaf5ff] px-2 text-[13px] whitespace-nowrap leading-none font-medium text-slate-900 ring-1 ring-[#0070c9]/20"
            >
              {path.map((n, i) => (
                <span key={n.name} className="flex items-center gap-1">
                  {i > 0 ? <span className="text-slate-400">/</span> : null}
                  {/* 접힌 카드(좁은 폭)에서는 상위 경로 아이콘을 빼 한 줄에 담는다 */}
                  <span className={i < path.length - 1 ? "hidden @min-[260px]:contents" : "contents"}>
                    <NodeIcon node={n} />
                  </span>
                  {n.name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

// ── 3. 손 각도 수집 격자 ──
// ROLL_COLS, PITCH_ROWS는 interaction-demos 값이라 features 간 import 금지에 걸려 로컬로 둔다
const ROLL_COLS = 5;
const PITCH_ROWS = 3;
const MIDDLE_ROW = 1; // 처음부터 찬 가운데 줄(10장)
const COUNTS = Array.from({ length: HC_COUNT_AT.length + 1 }, (_, i) => 10 + i);
const CELL_ONE = "color-mix(in srgb, #11d39b 22%, transparent)";
const CELL_FULL = "color-mix(in srgb, #11d39b 55%, transparent)";
const cellTxt = "absolute inset-0 flex items-start justify-center pt-[3px] font-mono text-xs font-semibold text-emerald-900 tabular-nums";

export function HandCoverageScene({ playing }: SceneProps) {
  const fillIndex = (r: number, c: number) => HC_FILLS.findIndex((f) => f.r === r && f.c === c);
  return (
    <Stage playing={playing} pause={2.6}>
      <div
        className="ss-a flex flex-col gap-2"
        style={{ width: "min(calc(100cqw - 24px), 320px)", animationName: "ss-hc-group" }}
      >
        <div className="flex h-5 items-center justify-between">
          <div className="h-5 overflow-hidden font-mono text-sm leading-5 font-semibold text-slate-900 tabular-nums">
            <div {...a("ss-hc-strip")}>
              {COUNTS.map((n) => (
                <div key={n} className="h-5 whitespace-nowrap">
                  {n} / 30
                </div>
              ))}
            </div>
          </div>
          <span
            className="ss-a rounded px-1.5 py-0.5 text-[13px] leading-none font-semibold"
            style={{ backgroundColor: "#fdecec", color: "#c2272d", animationName: "ss-hc-chip" }}
          >
            인식 한계
          </span>
        </div>

        <div className="relative">
          <div className="grid grid-cols-5 gap-1">
            {Array.from({ length: ROLL_COLS * PITCH_ROWS }, (_, i) => {
              const r = Math.floor(i / ROLL_COLS);
              const c = i % ROLL_COLS;
              const f = fillIndex(r, c);
              return (
                <div
                  key={i}
                  className="relative overflow-hidden rounded-md"
                  style={{ height: "clamp(30px, 13cqh, 52px)", backgroundColor: "rgba(15,23,42,0.07)" }}
                >
                  {r === MIDDLE_ROW ? (
                    <div className={cellTxt} style={{ backgroundColor: CELL_FULL }}>
                      2/2
                    </div>
                  ) : null}
                  {f >= 0 ? (
                    <>
                      <div className={`ss-a ${cellTxt}`} style={{ backgroundColor: CELL_ONE, animationName: `ss-hc-one${f}` }}>
                        1/2
                      </div>
                      <div className={`ss-a ${cellTxt}`} style={{ backgroundColor: CELL_FULL, animationName: `ss-hc-full${f}` }}>
                        2/2
                      </div>
                    </>
                  ) : null}
                  {c === 0 ? (
                    <div
                      className="ss-a absolute inset-0 rounded-md ring-2 ring-inset"
                      style={{ ["--tw-ring-color" as string]: DANGER, animationName: "ss-hc-limit" }}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
          {/* 커서: 격자 크기의 박스를 퍼센트로 옮기고, 점은 그 박스의 원점에 둔다 */}
          <div className="pointer-events-none absolute inset-0">
            <div {...a("ss-hc-cur")} className="ss-a absolute inset-0">
              <span className="absolute top-0.5 -left-1.5 size-3 rounded-full bg-white shadow ring-2" style={{ ["--tw-ring-color" as string]: "#0b8f6a" }}>
                <span className="absolute inset-[2px] rounded-full" style={{ backgroundColor: "#0b8f6a" }} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </Stage>
  );
}
