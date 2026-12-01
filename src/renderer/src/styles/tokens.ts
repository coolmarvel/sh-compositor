/**
 * 디자인 토큰 — 앱 코드는 이 파일에서만 색·크기를 가져온다.
 *
 * 값의 출처는 sh-design-system v0.1.3 의 `brand-compositor` 테마다 (`design-tokens/js/tokens.js`, `sh-ds init` 이 복사한 생성 파일).
 * 이 파일은 그 값을 앱에서 쓰는 이름으로 다시 묶고, 디자인 시스템에 없는 앱 전용 값(파일 목록 행·사이드바 폭 등)만 더한다.
 * 디자인 시스템을 올리면 `node <sh-design-system>/bin/sh-ds.mjs update` 로 design-tokens 를 다시 받고 여기서는 고칠 것이 없어야 한다.
 *
 * 계약(루트 DESIGN.md · sh-classic): 반경 0 · 1px 선 · 맑은 고딕 12px · 24px 컨트롤 · 안쪽 1px 점선 포커스 ·
 * 그림자는 팝오버/대화상자에만. 강조 파랑은 이 앱의 브랜드색 `#3b74f2` 를 흰 글자 대비 4.5 에 맞춘 `#336ef1`.
 * 크롬(타이틀바·메뉴·툴바·상태 줄) 기본은 회색이고 스킨 13종으로 바꿀 수 있다(skins.ts) — 그래서 크롬 색은 CSS 변수(`chrome.*`)로 참조한다.
 *
 * 값은 두 경로로 쓰인다:
 *  1) `applyTokens()` 가 `:root` 의 CSS 변수로 주입 → `base.css` 와 sx 의 var() 참조
 *  2) `theme.ts`(MUI)·컴포넌트가 같은 객체를 직접 참조
 */

import * as sh from '../../../../design-tokens/js/tokens.js'
import { SKINS, SkinName, ChromeSkin } from './skins'

/** 디자인 시스템의 '22px' 같은 값을 숫자로 (MUI sx 는 숫자를 px 로 받는다) */
const px = (v: string): number => Number.parseInt(v, 10)

export const color = {
  // 강조 — 실행 버튼·선택·링크·포커스에만. 배지·성공에 재사용하지 않는다
  accent: sh.colorAccent,
  accentHover: sh.colorAccentHover,
  accentPressed: sh.colorAccentPressed,
  accentSubtle: sh.colorAccentSubtle,
  accentSubtleHover: sh.colorAccentSubtleHover,
  // 표면
  canvas: sh.colorCanvas,
  sunken: sh.colorSunken,
  hover: sh.colorHover,
  input: sh.colorCanvas,
  /** 이미지를 보는 어두운 스테이지 */
  viewer: sh.colorStageImage,
  /** 체커보드(투명 표시) 두 칸 색 */
  checkerA: sh.colorStageCheckerA,
  checkerB: sh.colorStageCheckerB,
  // 선
  border: sh.colorBorder,
  borderStrong: sh.colorBorderStrong,
  grid: sh.colorGrid,
  // 글자
  text: sh.colorText,
  textSecondary: sh.colorTextSecondary,
  textMuted: sh.colorTextMuted,
  textOnAccent: sh.colorOnAccent,
  textDisabled: sh.colorTextDisabled,
  link: sh.colorLink,
  // 의미
  danger: sh.colorDanger,
  dangerSubtle: sh.colorDangerSubtle,
  dangerBorder: sh.colorDangerBorder,
  success: sh.colorSuccess,
  successSubtle: sh.colorSuccessSubtle,
  warning: sh.colorWarning,
  warningSubtle: sh.colorWarningSubtle,
  // 베벨 버튼 면 (흰색에서 회색으로)
  controlTop: sh.colorControlTop,
  controlBottom: sh.colorControlBottom,
  controlPressed: sh.colorControlPressed,
  buttonBorder: sh.colorControlBorder,
  /** 도구 버튼·입력·탭 hover 테두리 — 크롬에서 유일한 채도 */
  hoverEdge: sh.colorHoverEdge,
  /** 대화상자 덮개 — 검정 15% */
  scrim: sh.colorScrim
} as const

/** 두 색 평면 아이콘 팔레트 (DESIGN.md §7) — `components/icons.tsx` 만 쓴다. 진한 색은 윤곽, 밝은 색은 면 */
export const icon = {
  blue: sh.colorIconBlue,
  blueDark: sh.colorIconBlueDark,
  blueLight: sh.colorIconBlueLight,
  green: sh.colorIconGreen,
  greenDark: sh.colorIconGreenDark,
  greenLight: sh.colorIconGreenLight,
  orange: sh.colorIconOrange,
  orangeDark: sh.colorIconOrangeDark,
  orangeLight: sh.colorIconOrangeLight,
  red: sh.colorIconRed,
  redDark: sh.colorIconRedDark,
  redLight: sh.colorIconRedLight,
  purple: sh.colorIconPurple,
  purpleDark: sh.colorIconPurpleDark,
  purpleLight: sh.colorIconPurpleLight,
  teal: sh.colorIconTeal,
  tealDark: sh.colorIconTealDark,
  tealLight: sh.colorIconTealLight,
  yellow: sh.colorIconYellow,
  yellowDark: sh.colorIconYellowDark,
  yellowLight: sh.colorIconYellowLight,
  line: sh.colorIconLine,
  lineLight: sh.colorIconLineLight,
  ink: sh.colorIconInk,
  paper: sh.colorIconPaper,
  paperShade: sh.colorIconPaperShade
} as const

export const shadow = {
  raised: sh.shadowRaised,
  dialog: sh.shadowDialog
} as const

export const font = {
  /** 맑은 고딕 우선. 돋움은 굵은 글꼴이 없어 12px 굵게가 번지므로 UI 글꼴로 쓰지 않는다 */
  sans: sh.fontFamilyUi,
  mono: sh.fontFamilyMono,
  /** 상태 칸·단축키·툴팁·배지 (작은 글자도 10px 미만은 쓰지 않는다) */
  xs: px(sh.fontSizeCaption),
  /** 본문·라벨·버튼 — 기본 */
  md: px(sh.fontSizeBody),
  /** 대화상자 제목·섹션 강조 */
  lg: px(sh.fontSizeEmphasis),
  /** 화면 제목 (크롬 글자 상한) */
  xl: px(sh.fontSizeTitle),
  /** 문서·안내 제목 — 크롬에는 쓰지 않는다 */
  xxl: px(sh.fontSizeHeading),
  regular: sh.fontWeightRegular,
  semibold: sh.fontWeightSemibold,
  bold: sh.fontWeightBold,
  lhTight: sh.fontLineHeightTight,
  lhDense: sh.fontLineHeightDense,
  lhNormal: sh.fontLineHeightNormal
} as const

export const size = {
  /** 작은 버튼·아이콘 버튼 */
  ctlSm: px(sh.sizeControlSm),
  /** 기본 버튼·입력·선택 */
  ctlMd: px(sh.sizeControlMd),
  toolButton: px(sh.sizeToolButton),
  titleBar: px(sh.sizeTitlebar),
  menuBar: px(sh.sizeMenubar),
  toolBar: px(sh.sizeToolbar),
  optionBar: px(sh.sizeToolbar),
  statusBar: px(sh.sizeStatusbar),
  statusPane: px(sh.sizeStatusPane),
  panelTitle: px(sh.sizePanelTitle),
  dialogTitle: px(sh.sizeDialogTitle),
  /** 활성·비활성 같은 높이 */
  tab: px(sh.sizeTab),
  /** 목록 행 */
  row: px(sh.sizeRow),
  checkbox: px(sh.sizeCheckbox),
  scrollbar: px(sh.sizeScrollbar),
  windowButton: px(sh.sizeWindowButton),
  /** 아이콘 16 격자 */
  icon: px(sh.sizeIcon),
  /** 같은 아이콘의 2배 그림 (정수 배율만) */
  iconLarge: px(sh.sizeIconLarge),
  // 앱 전용
  /** 파일 목록 행(썸네일 포함) */
  fileRow: 34,
  sidebar: 220,
  thumb: 26
} as const

/** 간격 — 2·4·6·8·12·16 만 쓴다 */
export const space = {
  xs: px(sh.space2),
  sm: px(sh.space4),
  md: px(sh.space6),
  base: px(sh.space8),
  lg: px(sh.space12),
  xl: px(sh.space16)
} as const

/** 스킨이 바꾸는 크롬 색 — CSS 변수 참조 (값은 applySkin 이 :root 에 쓴다) */
const v = (k: keyof ChromeSkin): string => `var(--k-${kebab(k)})`
export const chrome = {
  frame: v('frame'),
  menubarTop: v('menubarTop'),
  menubarBottom: v('menubarBottom'),
  toolbarLight: v('toolbarLight'),
  toolbarFace: v('toolbarFace'),
  toolbarRow2Bottom: v('toolbarRow2Bottom'),
  toolbarHairline: v('toolbarHairline'),
  toolbarEdge: v('toolbarEdge'),
  pressed: v('pressed'),
  pressedLight: v('pressedLight'),
  separator: v('separator'),
  statusTop: v('statusTop'),
  statusLight: v('statusLight'),
  statusFace: v('statusFace'),
  tabActive: v('tabActive'),
  tabDivider: v('tabDivider')
} as const

/** 컴포넌트에서 쓰는 합성 값 — 베벨 면·띠는 여기서만 만든다 */
export const surface = {
  /** 버튼 면 (기본 상태) */
  bevel: `linear-gradient(${color.controlTop}, ${color.controlBottom})`,
  bevelHover: `linear-gradient(${color.controlTop}, ${color.controlTop})`,
  bevelPressed: color.controlPressed,
  /** 타이틀바·메뉴 바 띠 (위에서 아래로 살짝 어두워짐) */
  chrome: `linear-gradient(${chrome.menubarTop}, ${chrome.menubarBottom})`,
  /** 툴바 1줄 */
  toolbar: `linear-gradient(${chrome.toolbarLight}, ${chrome.toolbarFace})`,
  /** 툴바 2줄(옵션 바) */
  toolbar2: `linear-gradient(${color.canvas}, ${chrome.toolbarRow2Bottom})`,
  /** 상태 줄·비활성 탭·대화상자 버튼 줄 — 파란 스킨에서도 회색 */
  status: `linear-gradient(${chrome.statusLight}, ${chrome.statusFace})`,
  /** 켜진 토글·열린 드롭다운 */
  pressed: `linear-gradient(${chrome.pressedLight}, ${chrome.pressed})`
} as const

export const ui = { color, chrome, shadow, font, size, space, surface, icon } as const

/** 토큰을 `:root` CSS 변수로 주입 (base.css 가 var() 로 참조). 앱 시작 시 1회. */
export function applyTokens(root: HTMLElement = document.documentElement): void {
  const set = (name: string, value: string | number): void => root.style.setProperty(name, typeof value === 'number' ? `${value}px` : value)

  for (const [k, v] of Object.entries(color)) set(`--c-${kebab(k)}`, v)
  for (const [k, v] of Object.entries(shadow)) set(`--shadow-${kebab(k)}`, v)
  for (const [k, v] of Object.entries(size)) set(`--size-${kebab(k)}`, v)
  for (const [k, v] of Object.entries(space)) set(`--space-${kebab(k)}`, v)
  set('--font-sans', font.sans)
  set('--font-mono', font.mono)
  set('--font-xs', font.xs)
  set('--font-md', font.md)
  set('--font-lg', font.lg)
  set('--font-xl', font.xl)
  set('--font-xxl', font.xxl)
  set('--surface-chrome', surface.chrome)
  set('--surface-bevel', surface.bevel)
  applySkin(loadSkin(), root)
}

const SKIN_KEY = 'sc.skin'
/** 사용자가 스킨 메뉴에서 직접 고른 적이 있는지 (v1.2.3~). 그전에는 시작할 때마다 기본 파랑을 저장했다 */
const SKIN_CHOSEN_KEY = 'sc.skin.chosen'

/** 기본 크롬 스킨 — sh-classic 0.1.3 부터 회색이 기본이고 파랑은 고를 수 있는 스킨 */
export const DEFAULT_SKIN: SkinName = 'gray'

/**
 * 저장해 둔 스킨 (없거나 읽을 수 없으면 기본 회색) — 뷰어별 편의 설정이라 localStorage.
 * 옛 버전이 고르지 않아도 저장해 둔 'blue' 는 기본값으로 보고 회색을 쓴다. 다른 스킨은 사용자가 고른 것이므로 그대로.
 */
export function loadSkin(): SkinName {
  try {
    const s = localStorage.getItem(SKIN_KEY)
    if (s && s in SKINS && (s !== 'blue' || localStorage.getItem(SKIN_CHOSEN_KEY) === '1')) return s as SkinName
  } catch {
    /* 저장소를 못 쓰면 기본값 */
  }
  return DEFAULT_SKIN
}

/** 크롬 스킨 적용 (저장하지 않음) */
export function applySkin(name: SkinName, root: HTMLElement = document.documentElement): void {
  const skin = SKINS[name] ?? SKINS[DEFAULT_SKIN]
  for (const [k, val] of Object.entries(skin)) root.style.setProperty(`--k-${kebab(k)}`, val)
}

/** 스킨 메뉴에서 고름 — 적용 + 기억 */
export function chooseSkin(name: SkinName): void {
  applySkin(name)
  try {
    localStorage.setItem(SKIN_KEY, name)
    localStorage.setItem(SKIN_CHOSEN_KEY, '1')
  } catch {
    /* 무시 */
  }
}

function kebab(s: string): string {
  return s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)
}
