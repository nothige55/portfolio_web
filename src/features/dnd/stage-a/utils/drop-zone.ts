// 행 안에서 포인터가 있는 세로 구역. 원본은 문자열 그대로 썼다
export type DropZone = "top" | "middle" | "bottom" | "firstChild";

export type OverRect = { top: number; left: number; width: number; height: number };

// 판정 경계(px). 판정 함수와 판정 영역 띠 오버레이가 같이 쓴다
export const ZONE_EDGE = 10; // 위·아래 가장자리 폭
export const FIRST_CHILD_START = 20;
export const FIRST_CHILD_END = 30;

export function getDropZone(rect: OverRect, mouseY: number): DropZone | null {
  const mouseYDelta = mouseY - rect.top;

  if (mouseYDelta < 0 || mouseYDelta === rect.height) {
    return null;
  }
  if (rect.height > 30 && mouseYDelta >= FIRST_CHILD_START && mouseYDelta < FIRST_CHILD_END) {
    return "firstChild";
  }
  if (mouseYDelta >= ZONE_EDGE && mouseYDelta <= rect.height - ZONE_EDGE) {
    return "middle";
  }
  if (mouseYDelta > rect.height - ZONE_EDGE && mouseYDelta < rect.height) {
    return "bottom";
  }
  if (mouseYDelta < ZONE_EDGE || mouseYDelta > rect.height) {
    return "top";
  } // dnd-kit 충돌감지 알고리즘때문에 -1,0,30이 튀어나옴
  return null;
}

// 판정 경계로 행을 나눈 띠 목록. 구간 가운데를 getDropZone에 넣어 구하므로 판정과 어긋날 수 없다
export function getZoneBands(height: number): { start: number; end: number; zone: DropZone }[] {
  const cuts = [0, ZONE_EDGE, FIRST_CHILD_START, FIRST_CHILD_END, height - ZONE_EDGE, height]
    .filter((y) => y >= 0 && y <= height)
    .sort((a, b) => a - b);
  const bands: { start: number; end: number; zone: DropZone }[] = [];
  for (let i = 0; i < cuts.length - 1; i++) {
    const [start, end] = [cuts[i], cuts[i + 1]];
    if (end <= start) continue;
    const zone = getDropZone({ top: 0, left: 0, width: 0, height }, (start + end) / 2);
    if (!zone) continue;
    const last = bands[bands.length - 1];
    if (last && last.zone === zone && last.end === start) last.end = end;
    else bands.push({ start, end, zone });
  }
  return bands;
}
