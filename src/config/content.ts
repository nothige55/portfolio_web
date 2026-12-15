// 시안 세 개가 같이 쓰는 소개 내용. 출처는 이력서(trego_docs)이고, 수치는 공개 전에 다시 확인한다.
export const projects = [
  {
    id: "trego",
    name: "Trego",
    kicker: "실시간 협업 여행 플래너",
    period: "2025.05 – 2026.02 · 공개 저장소 버전 – 2026.09",
    role: "4인 · 프론트엔드 설계·구현 주도",
    // 홈 표지에 쓰는 이 프로젝트의 스택. 근거: dnd 데모가 옮겨 온 원본 코드(dnd-kit, zustand store, mapbox 지도)
    stack: ["React", "TypeScript", "dnd-kit", "Zustand", "Mapbox GL"],
    summary:
      "일정 짜기, 동시 편집, 장소 검색, 지도, 채팅을 한 화면에 모은 여행 플래너입니다.\n일정은 폴더 → 날짜 → 장소 트리로 다룹니다.",
    points: [
      {
        title: "스크롤해도 현재 위치를 알려 주는 경로 표시",
        body: "깊은 트리에서 지금 보는 장소가 어느 날짜인지 헷갈리는 문제를 사용하면서 발견했습니다. 고정 헤더 대신, 원래 라벨이 사라지는 순간에만 조상 경로가 표시되게 했습니다.",
      },
      {
        title: "계층 트리 드래그 앤 드롭",
        body: "삽입선에서 드롭 위치 미리보기로, 다시 앱 전체가 반응하는 방식으로 바꿨습니다.",
      },
      {
        title: "계층 트리 상태 설계",
        body: "조회·렌더링·순서 변경이 서로 다른 접근 방식을 요구해서, 기준 배열 하나에서 인덱스 세 개를 파생했습니다. 순서를 바꿀 때는 이웃 사이 중간값을 위치로 쓰는 분수 인덱싱(fractional indexing)으로 다른 행을 수정하지 않습니다.",
      },
      {
        title: "실시간 동시 편집",
        body: "변경을 로컬에 먼저 반영하고, 같은 서버 이벤트가 다시 와도 결과가 같게 만들어 로컬과 서버 상태가 어긋나지 않게 했습니다. 연결 하나로 트리·채팅·커서를 함께 쓰고, 되돌리기는 화면 스냅샷이 아니라 작업 단위 명령 이력이라 다른 사용자의 변경은 되돌리지 않습니다.",
      },
    ],
  },
  {
    id: "surgiauth",
    name: "SurgiAuth",
    kicker: "수술실 비접촉 제스처 인증",
    period: "2026.04 – 2026.10",
    role: "4인 · 프론트엔드 리드(손 추적·인증)",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Zustand",
      "Tailwind CSS",
      "MediaPipe",
      "Electron",
    ],
    summary:
      "장갑을 낀 손으로 화면을 만질 수 없는 수술실에서, 카메라로 손 동작을 읽어 인증하는 졸업작품입니다.",
    points: [
      {
        title: "열기 → 쥐기 → 열기",
        body: "한 번의 동작이 아니라 동작의 순서로 인증해서 우연한 동작을 걸러냅니다.",
      },
      {
        title: "MediaPipe 손 추적",
        body: "브라우저에서 GPU를 우선 사용해 손 추적을 실행합니다.",
      },
      {
        title: "Electron 단말 앱",
        body: "수술실 단말에서 실행되는 데스크톱 앱으로 패키징했습니다.",
      },
    ],
  },
] as const;

export const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "Zustand",
  "Vite",
  "Tailwind CSS",
] as const;

export const stackItems = [
  { name: "TypeScript", icon: "/stack/typescript.svg" },
  { name: "React", icon: "/stack/react.svg" },
  { name: "Next.js", icon: "/stack/nextdotjs.svg" },
  { name: "Zustand" },
  { name: "Vite", icon: "/stack/vite.svg" },
  { name: "Tailwind CSS", icon: "/stack/tailwindcss.svg" },
] as const;

export const collabItems = [
  { name: "Jira", icon: "/stack/jira.svg" },
  { name: "Confluence", icon: "/stack/confluence.svg" },
  { name: "Linear", icon: "/stack/linear.svg" },
  { name: "Notion", icon: "/stack/notion.svg" },
  { name: "Figma (UI 설계)", icon: "/stack/figma.svg" },
] as const;

// 소개 섹션. 근거: 제출한 포트폴리오 PDF 2쪽(관심과 강점)·3쪽(협업)을 한 문단으로 줄였다.
export const collabTools =
  "Jira · Confluence · Linear · Notion · Figma(UI 설계)";
export const interest =
  "사용자가 화면을 조작할 때 무슨 일이 일어날지 미리 알 수 있는 인터페이스를 만드는 데 관심이 많습니다. 매끄러운 반응은 그 아래의 상태 설계가 받쳐 줄 때 나온다고 생각해, 화면과 데이터가 어긋나지 않게 설계하는 일을 중요하게 여깁니다. 작게 만들어 직접 써 보며 다듬고, 이유를 설명할 수 있는 결정을 남기려고 합니다.";

export const education =
  "동양미래대학교 웹응용소프트웨어공학과 · 전문학사 2026.02 졸업 · 학사학위 전공심화과정 2027.02 졸업 예정";

export type Note = { value: string; label: string };

export const surgiNotes: readonly Note[] = [
  {
    value: "±25° · ±27°",
    label:
      "격자 범위입니다. 손바닥 인식이 풀리는 한계(좌우 54°·위아래 30°) 안에서 모든 칸이 차도록 잡았습니다.",
  },
  {
    value: "5 × 3",
    label: "좌우를 10°씩 5칸, 위아래를 18°씩 3칸으로 나눈 격자입니다.",
  },
  { value: "2장", label: "칸마다 2장씩, 모두 30장을 모읍니다." },
];

// /trego 상태 설계 절 수치. 근거: stage-c/utils/build-planner-tree.ts, stage-c/dnd/planner-drop-rules.ts
export const stateNotes: readonly Note[] = [
  {
    value: "3개",
    label:
      "id로 바로 찾는 표(entityMap)와 부모별 자식 목록(childrenMap) 덕분에, 드래그 중 조상 확인과 형제 찾기가 배열 전체를 매번 훑지 않습니다. 화면 순서는 펼친 목록(flattenedItems)으로 미리 만들어 둡니다.",
  },
  {
    value: "(앞 + 뒤) ÷ 2",
    label:
      "두 이웃 사이에 놓으면 중간값을 position으로 쓰는 분수 인덱싱(fractional indexing)이라 다른 행을 수정하지 않습니다.",
  },
  {
    value: "0.1",
    label: "이웃이 한쪽뿐이거나 없을 때 쓰는 간격(POSITION_STEP)입니다.",
  },
];

// /trego 실시간 협업 절의 본 앱 근거 링크. 이 저장소에는 데모가 없고 trego-web-portfolio에 있다.
export const syncLinks = [
  {
    label: "백엔드 없이 동작하는 /demo",
    href: "https://trego-web-portfolio.vercel.app/demo",
  },
  {
    label: "코드 보기",
    href: "https://github.com/nothige55/trego-web-portfolio",
  },
] as const;

// /trego 본문 초안. 근거: trego_docs(인터랙션-breadcrumb, architecture-decisions, 어필포인트-출처대조)를
// trego-frontend 커밋·코드와 대조했다. "공개 저장소 버전"은 trego-web-portfolio에서 한 일이다.
export type Story = {
  problem: string;
  // 근거가 없으면 비운다. 있을 때만 그린다.
  rejected?: readonly { option: string; reason: string }[];
  design: readonly string[];
  process?: string;
  // 팀 프로젝트 버전과 공개 저장소 버전 중 어디서 한 일인지 밝힐 때 쓴다.
  note?: string;
  limit?: string;
};

export const tregoStories = {
  nav: {
    problem:
      "일정이 길어지면 스크롤 중에 지금 보는 장소가 어느 지역, 몇 일차인지 알기 어렵습니다.",
    rejected: [
      { option: "고정 헤더", reason: "필요 없을 때도 공간을 차지합니다." },
      {
        option: "텍스트 경로('제주도 / 2일차')",
        reason:
          "첫 구현에 썼지만 목록 라벨과 모양이 달라 사용자에게 혼란을 줬습니다.",
      },
    ],
    design: [
      "원래 라벨이 화면 위로 사라질 때만 상위 경로(지역 › 날짜)를 표시합니다. 현재 행은 빼고 상위 항목만 보여 같은 라벨이 두 번 나오지 않습니다.",
      "목록 행과 경로 막대가 같은 라벨 컴포넌트를 씁니다.",
      "지역이 바뀌는 지점에서는 다음 지역 라벨이 이전 라벨을 밀어 올립니다.",
      "경로가 없을 때도 같은 높이의 빈 막대를 두어 레이아웃이 움직이지 않습니다.",
    ],
    process:
      "처음에는 스크롤 방향을 JS로 판정했지만 조건이 계속 늘었습니다. CSS sticky와 IntersectionObserver(요소가 화면에 보이는지 알려 주는 브라우저 API)로 바꿨다가, 필요한 판정이 '보이는가'가 아니라 '기준선을 지났는가'여서 요소 위치를 직접 재는 방식(getBoundingClientRect)으로 바꿨습니다. 공개 저장소 버전에서는 1~8px 단위로 스크롤하며 날짜가 한 행 늦게 표시되는 회귀를 찾아 수정했습니다.",
    limit:
      "라벨 글자가 행 가운데에 있어, 행이 다 가려지기 약 8px 전에 글자가 먼저 가려집니다. 기준선을 더 내리면 첫 폴더를 경로 막대가 덮기 때문에 현재 위치로 정했습니다.",
  },
  state: {
    problem:
      "같은 트리를 세 방식으로 조회해야 합니다. id로 노드를 찾고, 펼친 순서대로 렌더링하고, 순서를 바꿀 때는 한 부모의 자식 목록을 봅니다.",
    rejected: [
      {
        option: "트리 위치와 장소를 한 id로 관리",
        reason: "같은 장소를 여러 날짜에 넣는 경우를 표현할 수 없습니다.",
      },
      {
        option: "정수 순서와 뒤 형제 재번호",
        reason:
          "여러 사용자가 동시에 순서를 바꾸면 수정 범위가 넓어 충돌이 잦아집니다.",
      },
    ],
    design: [
      "서버에서 받은 평탄한 배열을 기준으로 두고, 조회 방식별 인덱스를 파생합니다.",
      "트리 위치(pathId)와 장소(id)를 분리해, 이동할 때는 위치 행의 부모와 position만 수정합니다.",
    ],
    process:
      "처음에는 중첩 트리를 재귀로 렌더링했지만, 계층을 넘나드는 이동을 추적하기 어려워 2025년 8월에 평탄한 배열로 바꾸고 드래그 앤 드롭을 다시 구현했습니다.",
    limit:
      "첫 자식 position이 0이면 중간값을 계산할 수 없어 -0.1을 씁니다. 같은 위치에 반복 삽입해 소수 정밀도가 부족해지면 재정렬이 필요하지만, 현재 데이터 규모에서는 발생하지 않습니다.",
  },
  sync: {
    problem:
      "서버(SignalR Hub)는 받은 변경을 검증 없이 프로젝트 참여자 전원에게 전달하고, 보낸 사람도 같은 이벤트를 받습니다. 처음 버전은 이 이벤트를 받은 뒤 화면을 갱신해서, 조작이 네트워크 왕복 시간만큼 늦게 반영됐습니다.",
    rejected: [
      {
        option: "서버 이벤트를 기다린 뒤 반영(처음 버전 방식)",
        reason: "드래그처럼 즉시 반응해야 하는 조작에 맞지 않습니다.",
      },
      {
        option: "트리 전체 스냅샷으로 되돌리기",
        reason: "되돌릴 때 다른 사용자의 변경까지 사라집니다.",
      },
    ],
    design: [
      "로컬에 먼저 반영한 뒤 서버에 보냅니다. 같은 이벤트가 두 번 와도 결과가 같도록(멱등) 반영 함수를 만들고, 바뀐 것이 없으면 기존 배열을 그대로 돌려줘 화면을 다시 그리지 않습니다.",
      "실패하면 REST로 서버 상태를 다시 받아 기준으로 삼습니다.",
      "되돌리기는 작업마다 실행/되돌리기 명령 쌍을 기록합니다. 처음 버전의 역명령 스택을 발전시킨 방식입니다.",
      "연결 하나를 일정·채팅·커서가 공유하고, 연결 관리·프로젝트 세션·기능별 명령을 세 계층으로 나눠 재연결 로직을 단위 테스트할 수 있게 했습니다.",
    ],
    note: "이 설계는 공개 저장소 버전에서 정리했습니다. 보낸 사람도 이벤트를 받는다는 서버 제약은 팀 프로젝트 개발 중에 파악했습니다.",
    limit:
      "여러 명령으로 된 작업이 중간에 실패하면 이미 성공한 서버 변경은 되돌리지 못합니다. 해결하려면 백엔드에 트랜잭션 명령이 필요합니다. 서버를 수정할 수 있었다면 서버가 확정 상태를 내려주는 구조가 더 적절합니다.",
  },
} satisfies Record<"nav" | "state" | "sync", Story>;

// /trego 역할 절. 근거: 포트폴리오 PDF 4쪽(역할·기여·결과).
export const tregoTeam = {
  role: "4인 팀에서 프론트엔드를 혼자 맡았습니다. 이후 공개 저장소용으로 프론트엔드를 TypeScript로 다시 구축했습니다.",
  contribution:
    "일정 트리 편집기, 장소 검색·상세, 지도 마커·경로, 팀 채팅, 커서 공유, 인증, 공유·초대 화면을 구현했습니다.",
  result:
    "계층 트리 드래그 앤 드롭을 세 차례 크게 바꿨고, 일정·채팅·커서를 실시간으로 함께 편집할 수 있게 했습니다. 학과 내 전문학사 졸업작품 경진대회에서 최우수상을 받았습니다.",
  notes: [
    "공개 저장소 버전은 기능 단위로 코드를 묶는 Bulletproof React 구조로 시작했습니다. 기능끼리 서로를 참조하지 않고, 여러 기능을 엮는 코드는 한 계층에만 둡니다.",
  ],
} as const;

// /surgiauth 인증 확정 절 아래 수치. 근거: surgiauth_frontend/src/features/ehr/hooks/use-stable-auth-verification.ts 주석, 커밋 797a1f9e.
export const stableAuthNotes: readonly Note[] = [
  {
    value: "3000ms",
    label: "같은 사람으로 이 시간 동안 계속 인식되면 인증을 확정합니다.",
  },
  {
    value: "500ms",
    label:
      "카메라 프레임이 이보다 오래 끊기면 쌓던 시간을 버리고 처음부터 셉니다. 확정 직전에도 한 번 더 확인합니다.",
  },
  {
    value: "300ms",
    label:
      "손이 흔들려 다른 판정이 나와도 이 시간 안에 돌아오면 이어서 셉니다.",
  },
];

// 홈 SurgiAuth 구간에 쓰던 고민. 이제 /surgiauth 제스처 수집 절에서 쓴다. 첫 번째는 1차(인식기), 두 번째는 2차(격자)다.
export const surgiPairs = [
  {
    problem:
      "수집 화면이 프레임을 거르지 않으면, 인증 동작과 상관없는 손 모양까지 학습 샘플로 저장되는 것을 확인했습니다.",
    decision:
      "MediaPipe의 손 모양 인식기를 프론트엔드에 넣어, 손바닥을 편 자세(open palm)로 인식된 프레임만 저장합니다.",
  },
  {
    problem:
      "손바닥 샘플의 품질을 높이려면 손을 여러 각도로 기울인 샘플이 필요했습니다.",
    decision:
      "손을 좌우로 돌린 각도(roll)와 손바닥을 위아래로 젖힌 각도(pitch)로 5×3 격자를 만들고, 칸마다 2장씩 모읍니다.",
  },
] as const;

// 홈 드래그 데모의 변천 요약. 글 상세와 커밋은 features/dnd/config/chapters.ts에 있다.
export const dragSteps = [
  {
    id: "a",
    hint: "일정을 끌어 보세요. 놓일 자리에 선이 그어집니다",
    versions: "V1~V3",
    title: "어디에 놓이는지 알려준다",
    body: "선과 박스가 놓일 위치를 표시합니다. 놓기 전에는 결과를 알 수 없다는 불안을 줄이려고 만들었습니다.",
  },
  {
    id: "b",
    hint: "일정을 다른 날짜 위로 끌어 보세요. 자리가 열립니다",
    versions: "V4",
    title: "붙는다",
    body: "놓을 수 있는 자리가 열리고 미리보기가 붙습니다. 결과를 미리 보여 주면 사용자가 예측할 부분이 줄어듭니다.",
  },
  {
    id: "c",
    hint: "일정을 끌어 보세요. 지도 경로도 같이 바뀝니다",
    versions: "V5~V6",
    title: "앱 전체가 반응한다",
    body: "드래그하는 동안 앱 전체가 함께 반응하고, 놓기 전에 놓일 위치를 미리 보여 줍니다. 지도는 데모용 좌표입니다.",
  },
] as const;

// /surgiauth 본문. 근거는 SurgiAuth 프론트(surgiauth_frontend)의 코드 주석·docs/frontend·커밋이다.
// 근거를 찾지 못한 항목(대안, 한계)은 비워 두었고, 성과 수치는 쓰지 않았다.
export const surgiStories = {
  auth: {
    problem:
      "손바닥 인증은 같은 사람으로 3초 동안 계속 인식되어야 확정됩니다. 그런데 기존 타이머는 시간만 쟀습니다. 카메라 화면이 멈추거나 브라우저 탭이 뒤로 가면 판정 결과가 더 오지 않는데도 타이머는 계속 돌아서, 마지막으로 성공한 장면 하나만으로 인증이 확정될 수 있었습니다.",
    design: [
      "판정 함수는 손이 잡힌 프레임마다 불립니다(서버 요청을 건너뛴 프레임 포함). 그래서 이 호출이 끊기지 않고 이어지는지로 카메라가 살아 있는지 판단합니다.",
      "호출 간격이 500ms를 넘으면 쌓던 시간을 버리고 처음부터 셉니다. 끊긴 사이에 다른 사람이 손을 넣었는지 알 수 없기 때문입니다.",
      "3초가 차서 확정하려는 순간에도 마지막 프레임이 500ms 안에 들어왔는지 다시 확인합니다. 아니면 확정하지 않고 처음부터 셉니다.",
      "도중에 다른 판정이 나와도 300ms 안에 돌아오면 이어서 셉니다. 300ms를 넘기면 처음부터 다시 셉니다.",
    ],
  },
  tracking: {
    problem:
      "MediaPipe(구글의 손 인식 라이브러리)는 손마다 고유 번호를 붙여 주지 않고, 결과에 담긴 손의 순서도 프레임마다 바뀔 수 있습니다. 손을 하나만 받으면 화면에 손이 여러 개 들어와도 알 수 없고, 첫 번째 손이 프레임마다 다른 손일 수 있어 화면에 그리는 손과 서버로 보내는 손이 달라질 수 있었습니다.",
    design: [
      "손을 최대 2개까지 받아, 손이 여러 개 들어온 상황을 알 수 있게 했습니다.",
      "따라갈 손은 직전 프레임과 손목 위치가 가장 가까운 손으로 직접 이어 붙입니다. 한 프레임 사이에 화면 폭의 25%(0.25)보다 멀리 움직이면 같은 손으로 보지 않습니다.",
      "손이 사라져도 500ms까지는 같은 손을 기다리고, 그 뒤에는 화면에 가장 크게 잡힌 손을 새로 따라갑니다.",
      "고른 손 하나만 다음 단계로 넘겨, 화면에 그리는 손과 서버로 보내는 손이 항상 같습니다.",
      "인증에 쓰는 손은 오른손으로 정했습니다. MediaPipe가 손마다 붙이는 왼손·오른손 판정(handedness)으로 걸러 냅니다.",
    ],
    limit:
      "MediaPipe는 입력이 거울처럼 좌우 반전된 셀카 화면이라고 보고 왼손·오른손을 붙이는데, 카메라 화면은 반전하지 않고 그대로 넘깁니다. 그래서 왼손과 오른손이 뒤바뀌어 나올 수 있어 실제 카메라로 확인이 필요합니다.",
  },
  gesture: {
    problem:
      "가입 화면은 손이 잡히는 동안 프레임을 계속 저장했지만, 그 프레임이 정말 요청한 손 모양인지는 확인하지 않았습니다. 손바닥을 편 자세(open palm)를 모으는 중에 주먹을 쥐어도 '편 손바닥'으로 저장되고, 이렇게 잘못 붙은 이름표는 학습에 그대로 들어가 인증 정확도를 떨어뜨립니다.",
    rejected: [
      {
        option: "서버의 인증 요청(/auth/verify)으로 손 모양 판정",
        reason:
          "이 요청은 손 모양 분류와 본인 확인을 함께 하는데, 본인 확인에 쓰는 개인별 모델(kNN)은 등록을 마쳐야 만들어집니다. 그래서 가입하는 중에는 쓸 수 없습니다.",
      },
    ],
    design: [
      "손 위치만 찾던 MediaPipe 모델(HandLandmarker)을 손 모양까지 분류하는 모델(GestureRecognizer)로 바꿨습니다. 두 모델을 함께 돌리는 게 아니라 하나로 바꾼 것뿐이라, 손 좌표는 그대로 받으면서 프레임당 비용은 늘지 않았습니다.",
      "이 모델이 구분하는 손 모양 8가지 중 프로젝트에서 쓰는 5가지만 받고, 지금 모으는 손 모양과 인식 결과가 같은 프레임만 저장합니다.",
      "인증에 사용되는 Open Palm의 경우 각도가 다양한 샘플을 모으기 위해, 손을 좌우로 돌린 각도(roll)와 손바닥을 위아래로 젖힌 각도(pitch)로 5×3 격자를 만들고 칸마다 2장씩 모두 30장을 모읍니다.",
    ],
    process:
      "처음에는 격자 범위를 ±90°로 잡았는데, 손바닥 인식이 유지되는 한계가 좌우 약 54°·위아래 약 30°라 가운데 줄 3칸만 찼습니다. 그래서 격자를 인식 한계 안쪽인 좌우 ±25°(칸마다 10°), 위아래 ±27°(칸마다 18°)로 좁혔습니다. 좌우는 한계 전에도 손 모양 인식이 자주 풀려서, 한계보다 훨씬 안쪽까지 좁게 나눴습니다.",
    // 0.6 근거: surgiauth_frontend/src/lib/hand-tracking/gesture-recognition.ts GESTURE_RECOGNITION_MIN_SCORE
    limit:
      "손 모양을 가리는 분류기가 프론트엔드(MediaPipe)와 백엔드(자체 SVM 모델) 두 곳에 있어, 가입 때 저장된 프레임을 인증 때는 다른 손 모양으로 판정할 수 있습니다. 손 모양 인식 점수 기준 0.6은 실험으로 정한 값이 아닙니다.",
  },
  device: {
    problem:
      "수술 화면은 EHR 차트가 중심이라, 인증·기록 패널(Auth·Log)을 기본으로 함께 띄우면 차트를 볼 영역이 줄어듭니다. 그래서 패널을 별도 창으로 떼어 쓸 수 있는 선택지를 두었습니다. 인증 실패로 인한 잠금은 계정이 아니라 기기 단위로 걸어야 했습니다.",
    // 잠금 원인 근거: surgiauth_frontend 커밋 4e04abbb, 07618769 (user_id가 비어 잠금 키가 auth:lockout:None 하나로 모임)
    design: [
      "패널 떼어 내기: 인증·기록 패널을 420×760 크기의 새 창으로 띄웁니다. 어느 패널이 떼어져 있는지는 창끼리 메시지(BroadcastChannel)를 주고받아 맞추고, 창이 닫힐 때도 알립니다.",
      "기기 식별값(device_id): 기기마다 고유값(UUID)을 만들어 인증 요청에 함께 보내고, 잠금과 실패 횟수를 이 값으로 셉니다. 사용자 ID를 보내지 않게 바뀐 뒤 모든 기기가 잠금 기준 하나를 같이 써서, 기기 하나가 잠기면 전부 잠겼습니다. 이를 기기 단위로 바꿨습니다. 이 값이 PC마다 고정되도록 수술실 단말은 웹이 아니라 데스크톱 앱(Electron)으로 실행하고, 값은 앱 저장 폴더에 둡니다.",
    ],
    limit:
      "웹에서는 브라우저마다 값을 만들어 브라우저 저장소에 둡니다. 저장소를 지우거나 시크릿 창을 쓰면 값이 새로 만들어져 잠금이 풀리는데, 앱을 다시 설치하는 것과 같은 수준의 우회라 허용했습니다.",
  },
} satisfies Record<"auth" | "tracking" | "gesture" | "device", Story>;

// /surgiauth 역할 절. 근거: 포트폴리오 PDF 8쪽.
export const surgiTeam = {
  role: "4인 팀에서 프론트엔드 리드를 맡고, 손 추적과 인증 화면을 중심으로 구현했습니다.",
  contribution:
    "손 추적, 인증 확정, 손 모양 수집 화면, 분리 창, 기기 단위 잠금을 만들었습니다.",
  result:
    "학과 내 학사학위 전공심화과정 졸업작품 경진대회에서 최우수상을 받았습니다.",
  notes: [
    "Jira는 졸업작품 규모에 비해 설정과 관리가 무거워, 더 가벼운 Linear로 바꿔 협업했습니다.",
    "기능 단위로 코드를 묶는 Bulletproof React 구조로 시작했습니다. 기능끼리 서로를 참조하지 않고, 여러 기능을 엮는 코드는 한 계층에만 둡니다.",
  ],
} as const;

// /surgiauth 맨 위 인증 흐름. 근거: 포트폴리오 PDF 9쪽.
export const authFlow = [
  { title: "카메라", body: "단말 카메라가 프레임을 계속 받습니다." },
  {
    title: "손 추적",
    body: "MediaPipe가 손 관절 좌표를 찾고, 따라갈 오른손 하나를 고릅니다.",
  },
  {
    title: "서버 판정",
    body: "손 좌표를 보내면 서버가 손 모양을 분류하고 등록된 사람인지 확인합니다.",
  },
  {
    title: "3초 확정",
    body: "같은 사람으로 3초 동안 끊김 없이 인식되면 인증을 확정합니다.",
  },
  {
    title: "대체 경로",
    body: "장갑 때문에 손바닥 인증이 계속 안 되면 '편다 → 쥔다 → 다시 편다' 동작 인증으로 바꿉니다.",
  },
] as const;
export const authFlowNote =
  "인증 실패가 쌓이면 계정이 아니라 기기 단위로 잠급니다.";

// /studies/hand-coverage 요약.
export const handCoverageSummary = {
  problem:
    "가입 화면이 손 모양을 확인하지 않고 프레임을 저장해, 잘못된 이름표가 붙은 샘플이 학습에 들어갔습니다. 손바닥 샘플은 각도도 한쪽에 몰렸습니다.",
  decision:
    "손 모양 인식기로 요청한 손 모양과 같은 프레임만 저장하고, 손바닥은 좌우·위아래 각도로 나눈 5×3 격자의 칸마다 2장씩 모읍니다.",
  basis:
    "처음 ±90° 격자는 가운데 줄 3칸만 찼습니다. 인식이 유지되는 한계를 재서 격자를 좌우 ±25°, 위아래 ±27°로 좁혔습니다.",
};

// /next 홈 스터디 카드. scene은 features/home/components/study-scenes의 미니 장면 이름이다.
export const studies = [
  { href: "/studies/tree-dnd", scene: "tree-dnd", imageAlt: "일정 트리에서 행을 끌면 대상 행의 위쪽 앞, 가운데 안, 아래쪽 뒤 구역에 따라 삽입선이나 테두리가 나타나고, 놓을 수 없는 곳은 불가로 표시되는 장면", project: "Trego", title: "트리 드래그 앤 드롭 판정", problem: "같은 포인터 위치가 앞인지, 안인지, 놓을 수 없는 곳인지 놓기 전에 알려야 합니다.", result: "삽입선에서 미리보기로, 다시 지도까지 반응하는 방식으로 세 번 바꿨고, 라이브러리 세 개와 판정 방식을 비교했습니다." },
  { href: "/studies/breadcrumb", scene: "breadcrumb", imageAlt: "트리가 스크롤되어 라벨 행이 위로 사라지는 순간 고정 경로가 제주도에서 서귀포 / 8월 14일로 바뀌는 장면", project: "Trego", title: "스크롤 문맥 breadcrumb", problem: "행 높이가 제각각이고 접히는 트리에서, 스크롤하면 지금 위치를 잃습니다.", result: "라벨이 사라지는 순간에만 경로가 이어받게 하고, 1~8px 단위로 스크롤하며 회귀 두 개를 고쳤습니다." },
  { href: "/studies/hand-coverage", scene: "hand-coverage", imageAlt: "커서가 5×3 각도 격자의 칸을 지나며 칸마다 2장씩 채우고, 인식 한계 밖으로 나가면 칸이 차지 않는 장면. 30장 중 17장 수집", project: "SurgiAuth", title: "손 각도 수집 격자", problem: "인식 한계 밖의 각도를 요구하면 수집 격자가 끝내 차지 않습니다.", result: "인식 한계를 재서 격자를 ±25°·±27°로 좁히고, 손 모양이 맞는 프레임만 저장했습니다." },
] as const;
