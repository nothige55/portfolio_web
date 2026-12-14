// /studies/tree-dnd 본문. 근거: stage-c/dnd/resolve-planner-drop.ts, use-planner-drag-and-drop.ts, /Users/jinha/tree-dnd-compare/NOTES.md
export const treeDndSummary = {
  problem: "트리에서 포인터가 한 행 위에 있을 때, 그 자리가 앞인지, 안인지, 뒤인지, 놓을 수 없는 곳인지 놓기 전에 알 수 있어야 합니다.",
  decision: "놓일 행은 정렬 순서로, 깊이는 드래그를 시작한 곳에서 가로로 움직인 거리로 정하고, 결과는 놓기 전에 트리와 지도에 미리 보여 줍니다.",
  basis: "같은 데이터와 같은 계층 규칙에 Pragmatic drag and drop, headless-tree, React Aria를 붙여 판정 방식을 비교했습니다.",
};
export const treeDndRules = [
  "놓일 행은 dnd-kit 정렬 순서에서 포인터 아래에 있는 행으로 정합니다.",
  "깊이는 드래그를 시작한 곳에서 가로로 움직인 거리를 들여쓰기 폭 30px로 나눠 반올림합니다(round(offset / 30)). 마지막 자식 근처만이 아니라 모든 행에서 같은 규칙입니다.",
  "날짜·폴더 안으로 넣는 판정은 잡은 행의 앞쪽 가장자리가 대상 행에 7.5px 안으로 닿았을 때만 엽니다. 겹쳤다는 이유만으로 안으로 넣지 않습니다.",
  "자동으로 펼쳐진 직후에는 잡은 행이 7.5px 넘게 움직여야 다시 판정합니다. 펼침 때문에 행이 밀린 것을 사용자의 이동으로 보지 않기 위해서입니다.",
  "놓을 수 없는 자리에서는 미리보기를 숨기고, 지도도 바꾸지 않습니다.",
] as const;
export const treeDndAlternatives = {
  columns: ["", "Trego", "Pragmatic", "headless-tree", "React Aria"],
  rows: [
    ["자식을 못 받는 행 위", "죽은 구간 없음. 정렬 순서로 앞뒤를 정함", "위 약 25% 위로, 가운데 약 50% 불가, 아래 약 25% 아래로", "위아래 반씩, 죽은 구간 없음", "위아래 반씩, 죽은 구간 없음"],
    ["자식을 받는 행의 '위로' 영역", "가장자리 7.5px 접촉으로 안/밖 구분", "약 25%", "30%", "가장자리 5px"],
    ["깊이 변경", "모든 행에서 가로 이동량", "마지막 자식 근처에서 절대 x 위치", "마지막 자식 근처에서 절대 x 위치", "x 이동 방향(왼쪽으로 10px)"],
    ["놓을 수 없을 때", "미리보기 숨김", "경고색 표시, 다른 자리로 대체하지 않음", "표시 없음, 부모 쪽 자리로 대체", "표시 없음, 유효한 후보로 대체"],
    ["키보드 드래그", "없음", "없음", "내장", "내장(드래그 핸들 필요)"],
    ["확인 방법", "코드", "합성 드래그로 측정", "측정과 코드", "코드"],
  ],
} as const;
export const treeDndAlternativesNote = "headless-tree와 React Aria의 드래그 중 화면은 직접 보지 못했고, React Aria의 영역은 측정하지 않았습니다.";
export const treeDndCosts = [
  "깊이를 가로 이동량으로 정해서 어느 행에서든 레벨을 바꿀 수 있습니다. 대신 세로로만 옮기려다 손이 옆으로 흔들리면 레벨이 바뀝니다.",
  "키보드로 드래그할 수 없습니다. 비교한 라이브러리 중 headless-tree와 React Aria에는 내장된 기능입니다.",
  "드래그 중 상태를 스크린 리더에 알리지 않습니다.",
] as const;
export const treeDndChecks = [
  "위치 계산(calc-new-position)과 드래그 미리보기 트리(with-drag-preview), 지도 모델에 단위 테스트가 있습니다.",
  "비교 프로토타입은 세 라이브러리에 같은 데이터와 같은 규칙 함수를 얹고, 같은 테스트 11개를 통과시켰습니다.",
  "Pragmatic의 판정 영역은 합성 드래그 이벤트로 행 높이 비율을 쟀습니다.",
] as const;

// 행 높이 비율(%) 기준 판정 띠. 근거: tree-dnd-compare/NOTES.md, stage-a drop-zone(30px 행에서 10px = 33%)
// edgePx: 위·아래 띠를 비율이 아니라 고정 px로 그린다(React Aria는 가장자리 5px)
export type ZoneKind = "before" | "inside" | "after" | "blocked";
export const treeDndZones = [
  { name: "Trego V1~V3", basis: "코드", container: [["before", 33], ["inside", 34], ["after", 33]], leaf: [["before", 33], ["blocked", 34], ["after", 33]] },
  { name: "Pragmatic", basis: "합성 드래그로 측정", container: [["before", 25], ["inside", 50], ["after", 25]], leaf: [["before", 25], ["blocked", 50], ["after", 25]] },
  { name: "headless-tree", basis: "측정과 코드", container: [["before", 30], ["inside", 40], ["after", 30]], leaf: [["before", 50], ["after", 50]] },
  { name: "React Aria", basis: "코드", edgePx: 5, container: [["before", 5], ["inside", 90], ["after", 5]], leaf: [["before", 50], ["after", 50]] },
] as const;
export const zoneLabels = { before: "위로", inside: "안으로", after: "아래로", blocked: "불가" } as const;
// [현재 띠, 나머지 띠]. 데모 위 띠(stage-a)와 비교 띠가 같이 쓴다
export const zoneTone: Record<ZoneKind, readonly [string, string]> = {
  before: ["bg-sky-500/50", "bg-sky-500/15"],
  after: ["bg-sky-500/50", "bg-sky-500/15"],
  inside: ["bg-emerald-500/50", "bg-emerald-500/15"],
  blocked: ["bg-rose-500/50", "bg-rose-500/15"],
};
// 근거: Pragmatic attach-instruction.js의 mode 'expanded', headless-tree getDropTarget의 ExpandedFolder
export const expandedZonesNote =
  "위 띠는 접힌 행 기준입니다. 펼친 행에서는 Pragmatic과 headless-tree 모두 아래로 구간이 없고, 위 25%(headless-tree는 30%)만 위로, 나머지는 안으로입니다. React Aria의 펼친 행은 확인하지 않았습니다.";
