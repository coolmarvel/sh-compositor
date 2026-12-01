import type { ReactNode, SVGProps } from 'react'
import { icon as c } from '../styles/tokens'

/**
 * 아이콘 — sh-classic 0.1.3 DESIGN.md §7. 직접 그린 그림이다(남의 아이콘 이미지·모양을 옮기지 않는다).
 *
 * `Ico.*`  도구 레일·도구 줄·패널 버튼의 **두 색 평면 아이콘**. 16×16 격자, 1px 윤곽은 x.5 좌표, 면의 가장자리는 정수 좌표.
 *          색은 `icon.*` 팔레트(design-tokens 의 `--sh-color-icon-*` 값)만 쓴다: 밝은 면 + 같은 색의 진한 윤곽, 종이는 paper + line.
 *          의미 색: 파랑 = 입력·문서 동작, 초록 = 추가, 빨강 = 삭제, 보라 = 구조, 청록 = 데이터, 주황 = 변형, 노랑 = 강조·폴더.
 *          버튼이 색을 바꾸지 않는다 — 비활성은 불투명도 0.35, 켜짐은 버튼 면으로 표시한다.
 *          큰 그림(32)은 같은 16 그림을 2배로만 그린다(정수 배율).
 * `Glyph.*` 메뉴 체크·콤보 삼각형·닫기 ✕ 같은 **단색 글리프**. 픽셀 단위로 그리고 `currentColor` 를 따른다
 *          (닫기 버튼 hover 의 흰 ✕, 주 버튼 위 흰 글리프처럼 글자색과 함께 바뀌어야 하는 곳).
 */

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'ref' | 'children'> & { size?: number }
export type IconComponent = (p: IconProps) => JSX.Element

function make(name: string, body: ReactNode, grid = 16): IconComponent {
  const Icon = ({ size = grid, style, ...rest }: IconProps): JSX.Element => (
    <svg viewBox={`0 0 ${grid} ${grid}`} width={size} height={size} aria-hidden="true" focusable="false" data-icon={name} style={{ display: 'inline-block', flexShrink: 0, ...style }} {...rest}>
      {body}
    </svg>
  )
  Icon.displayName = `Icon.${name}`
  return Icon
}

/** 면 + 1px 윤곽 */
const fs = (fill: string, stroke: string): { fill: string; stroke: string; strokeWidth: number } => ({ fill, stroke, strokeWidth: 1 })
/** 윤곽만 */
const st = (stroke: string, width = 1): { fill: string; stroke: string; strokeWidth: number } => ({ fill: 'none', stroke, strokeWidth: width })
const round = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** 픽셀 그림: '#' 칸을 1px 사각형으로 (같은 줄의 이어진 칸은 하나로) */
function pixels(rows: string[], x0 = 0, y0 = 0): ReactNode {
  const rects: JSX.Element[] = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      if (row[x] !== '#') {
        x++
        continue
      }
      const start = x
      while (row[x] === '#') x++
      rects.push(<rect key={`${y}-${start}`} x={x0 + start} y={y0 + y} width={x - start} height={1} fill="currentColor" />)
    }
  })
  return rects
}

// ---- 공용 조각 ----

/** 흰 종이(접힌 귀) */
const page = (
  <>
    <path d="M2.5.5h6l4 4v11h-10z" {...fs(c.paper, c.line)} />
    <path d="M8.5.5v4h4" {...fs(c.paperShade, c.line)} />
  </>
)
/** 오른쪽 아래 초록 + (흰 테두리로 바탕과 떼어 놓는다) */
const plusBadge = (
  <>
    <path d="M11 9h2v2h2v2h-2v2h-2v-2H9v-2h2z" fill={c.paper} stroke={c.paper} strokeWidth={2} strokeLinejoin="round" />
    <path d="M11 9h2v2h2v2h-2v2h-2v-2H9v-2h2z" fill={c.green} />
  </>
)
/** 닫힌 노란 폴더 */
const folder = (
  <>
    <path d="M.5 13.5v-11h5l2 2h8v9z" {...fs(c.yellow, c.yellowDark)} />
    <path d="M.5 13.5v-8h15v8z" {...fs(c.yellowLight, c.yellowDark)} />
  </>
)
/** 돋보기 (기호는 따로) */
const lens = (
  <>
    <path d="M10.5 10.5l4 4" {...st(c.line, 2)} strokeLinecap="round" />
    <circle cx={6.5} cy={6.5} r={5} {...fs(c.blueLight, c.blueDark)} />
  </>
)
/** 지우개 몸통 (위 빨강, 아래 흰 부분) */
const eraserBody = (
  <>
    <path d="M9 1.5L14.5 7 10 11.5 4.5 6z" {...fs(c.redLight, c.redDark)} strokeLinejoin="round" />
    <path d="M4.5 6l5.5 5.5-3 3L1.5 9z" {...fs(c.paper, c.line)} strokeLinejoin="round" />
  </>
)
/** 사진 (하늘·산·해) — 바깥 사각형 안 1..15 × 3..13 */
const picture = (
  <>
    <rect x={0.5} y={2.5} width={15} height={11} {...fs(c.blueLight, c.line)} />
    <path d="M1 13l4.5-5 3 3 2-2 4.5 4z" fill={c.green} />
    <path d="M1 13l4.5-5 3 3 2-2 4.5 4" {...st(c.greenDark)} strokeLinejoin="round" />
    <circle cx={11.5} cy={5.5} r={1.5} fill={c.yellow} />
  </>
)
/** 왼쪽 맞춤 그림 — 나머지 맞춤은 이것을 돌리거나 축을 옮긴 것 */
const alignBars = (x1: number, x2: number): ReactNode => (
  <>
    <rect x={x1} y={3.5} width={10} height={3} {...fs(c.blueLight, c.blueDark)} />
    <rect x={x2} y={9.5} width={6} height={3} {...fs(c.blueLight, c.blueDark)} />
  </>
)
const alignLeft = (
  <>
    {alignBars(2.5, 2.5)}
    <rect x={1} y={1} width={1} height={14} fill={c.ink} />
  </>
)
const alignCenter = (
  <>
    {alignBars(2.5, 4.5)}
    <rect x={7} y={1} width={1} height={14} fill={c.ink} />
  </>
)
const alignRight = (
  <>
    {alignBars(3.5, 7.5)}
    <rect x={14} y={1} width={1} height={14} fill={c.ink} />
  </>
)
const distribute = (
  <>
    <rect x={1.5} y={3.5} width={3} height={9} {...fs(c.blueLight, c.blueDark)} />
    <rect x={6.5} y={3.5} width={3} height={9} {...fs(c.blueLight, c.blueDark)} />
    <rect x={11.5} y={3.5} width={3} height={9} {...fs(c.blueLight, c.blueDark)} />
  </>
)
const flip = (
  <>
    <path d="M5.5 3.5v10h-5z" {...fs(c.blue, c.blueDark)} strokeLinejoin="round" />
    <path d="M10.5 3.5v10h5z" {...fs(c.paper, c.line)} strokeLinejoin="round" />
    <path d="M7 1h2v2H7zM7 5h2v2H7zM7 9h2v2H7zM7 13h2v2H7z" fill={c.line} />
  </>
)
const undoArrow = (
  <>
    <path d="M5 6h4.5C12 6 14 7.8 14 10s-2 4-4.5 4H6" {...st(c.blue, 2)} />
    <path d="M1 6l4-4v8z" fill={c.blue} />
  </>
)
const rotateArrow = (
  <>
    <path d="M12.33 6.5A5 5 0 1 1 8 4" {...st(c.blue, 2)} />
    <path d="M7.5 1v6L11 4z" fill={c.blue} />
  </>
)
const eye = <path d="M.5 8C2.5 4.5 5 3.5 8 3.5s5.5 1 7.5 4.5c-2 3.5-4.5 4.5-7.5 4.5S2.5 11.5.5 8z" strokeLinejoin="round" />
const sparkle = <path d="M6.5 1l1.6 3.9 3.9 1.6-3.9 1.6L6.5 12 4.9 8.1 1 6.5l3.9-1.6z" {...fs(c.yellow, c.yellowDark)} strokeLinejoin="round" />
const mirrorX = (body: ReactNode): ReactNode => <g transform="matrix(-1 0 0 1 16 0)">{body}</g>
const rot90 = (body: ReactNode): ReactNode => <g transform="rotate(90 8 8)">{body}</g>

/** 두 색 평면 아이콘 (16×16) */
export const Ico = {
  // ---- 도구 ----
  move: make(
    'move',
    <>
      <rect x={7} y={4} width={2} height={8} fill={c.blue} />
      <rect x={4} y={7} width={8} height={2} fill={c.blue} />
      <path d="M8 1l3 3H5zM8 15l-3-3h6zM1 8l3-3v6zM15 8l-3 3V5z" fill={c.blueDark} />
    </>
  ),
  marquee: make('marquee', <rect x={1.5} y={2.5} width={13} height={11} {...fs(c.blueLight, c.ink)} strokeDasharray="2 1" />),
  lasso: make(
    'lasso',
    <>
      <ellipse cx={8.5} cy={6.5} rx={6} ry={4} {...fs(c.blueLight, c.blueDark)} />
      <path d="M4.5 9.5c-1.5 1-1.5 3 0 3.5s1 2-.5 2.5" {...st(c.blueDark)} {...round} />
    </>
  ),
  wand: make(
    'wand',
    <>
      <path d="M2 14l7.5-7.5" {...st(c.ink, 2)} strokeLinecap="round" />
      <path d="M11.5 1l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" {...fs(c.yellow, c.yellowDark)} strokeLinejoin="round" />
    </>
  ),
  objectSelect: make(
    'objectSelect',
    <>
      <path d="M1.5 5V1.5H5M11 1.5h3.5V5M14.5 11v3.5H11M5 14.5H1.5V11" {...st(c.line)} />
      <path d="M3.5 13.5c0-3 2-4.5 4.5-4.5s4.5 1.5 4.5 4.5z" {...fs(c.purpleLight, c.purpleDark)} strokeLinejoin="round" />
      <circle cx={8} cy={6} r={2.5} {...fs(c.purple, c.purpleDark)} />
    </>
  ),
  crop: make(
    'crop',
    <>
      <path d="M5 1v10h10" {...st(c.ink, 2)} />
      <path d="M1 5h10v10" {...st(c.blue, 2)} />
    </>
  ),
  brush: make(
    'brush',
    <>
      <path d="M15 2.5L13.5 1 8 6.5 9.5 8z" {...fs(c.orange, c.orangeDark)} strokeLinejoin="round" />
      <path d="M8 6.5L9.5 8l-1 1L7 7.5z" {...fs(c.paperShade, c.line)} strokeLinejoin="round" />
      <path d="M7 7.5L8.5 9c0 2.5-2.5 5.5-7.5 6 .5-5 3.5-7.5 6-7.5z" {...fs(c.blue, c.blueDark)} strokeLinejoin="round" />
    </>
  ),
  eraser: make(
    'eraser',
    <>
      {eraserBody}
      <path d="M7.5 14.5H15" {...st(c.lineLight)} />
    </>
  ),
  spotHealing: make(
    'spotHealing',
    <>
      <path d="M2.6 10.1l7.5-7.5a2.5 2.5 0 0 1 3.5 3.5l-7.5 7.5a2.5 2.5 0 0 1-3.5-3.5z" {...fs(c.orangeLight, c.orangeDark)} />
      <path d="M8.1 5.6l2.5 2.5-2.5 2.5-2.5-2.5z" {...fs(c.paper, c.orangeDark)} strokeLinejoin="round" />
    </>
  ),
  aiEraser: make(
    'aiEraser',
    <>
      <g transform="translate(1 1)">{eraserBody}</g>
      <path d="M3.5.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" {...fs(c.yellow, c.yellowDark)} strokeLinejoin="round" />
    </>
  ),
  cloneStamp: make(
    'cloneStamp',
    <>
      <circle cx={8} cy={3.5} r={2.5} {...fs(c.orange, c.orangeDark)} />
      <rect x={6.5} y={5.5} width={3} height={3} {...fs(c.orangeLight, c.orangeDark)} />
      <rect x={2.5} y={8.5} width={11} height={3} {...fs(c.orange, c.orangeDark)} />
      <rect x={1.5} y={11.5} width={13} height={3} {...fs(c.paperShade, c.line)} />
    </>
  ),
  blur: make(
    'blur',
    <>
      <path d="M8 1.5C6 4.5 3.5 7 3.5 10a4.5 4.5 0 0 0 9 0c0-3-2.5-5.5-4.5-8.5z" {...fs(c.blueLight, c.blueDark)} strokeLinejoin="round" />
      <path d="M5.5 10A2.5 2.5 0 0 0 8 12.5" {...st(c.blue)} strokeLinecap="round" />
    </>
  ),
  dodge: make(
    'dodge',
    <>
      <path d="M6.5 9.5l-5 5" {...st(c.line, 2)} strokeLinecap="round" />
      <circle cx={10} cy={6} r={4.5} fill={c.paper} />
      <path d="M10 1.5a4.5 4.5 0 0 1 0 9z" fill={c.yellow} />
      <circle cx={10} cy={6} r={4.5} {...st(c.line)} />
    </>
  ),
  gradient: make(
    'gradient',
    <>
      <rect x={1.5} y={3.5} width={13} height={9} {...fs(c.paper, c.line)} />
      <rect x={2} y={4} width={3} height={8} fill={c.blueDark} />
      <rect x={5} y={4} width={3} height={8} fill={c.blue} />
      <rect x={8} y={4} width={3} height={8} fill={c.blueLight} />
    </>
  ),
  pen: make(
    'pen',
    <>
      <path d="M5.5 4.5h4l2 4-4 6-4-6z" {...fs(c.paperShade, c.ink)} strokeLinejoin="round" />
      <path d="M7.5 9.5v4.5" {...st(c.ink)} />
      <circle cx={7.5} cy={8.5} r={1} fill={c.ink} />
      <rect x={5.5} y={1.5} width={4} height={3} {...fs(c.blue, c.blueDark)} />
    </>
  ),
  shape: make(
    'shape',
    <>
      <circle cx={10.5} cy={5.5} r={4} {...fs(c.greenLight, c.greenDark)} />
      <rect x={1.5} y={6.5} width={8} height={8} {...fs(c.blueLight, c.blueDark)} />
    </>
  ),
  type: make('type', <path d="M2 2h12v3h-1l-1-1H9v9h2v1H5v-1h2V4H4L3 5H2z" fill={c.ink} />),
  eyedropper: make(
    'eyedropper',
    <>
      <path d="M10 6l-7 7" {...st(c.blueDark, 3)} strokeLinecap="round" />
      <path d="M10 6l-7 7" {...st(c.blueLight, 1)} strokeLinecap="round" />
      <path d="M8.5 4.5l3 3" {...st(c.ink, 2)} />
      <circle cx={12} cy={4} r={2.5} fill={c.ink} />
    </>
  ),
  hand: make(
    'hand',
    <path
      d="M5.5 8.5v-5a1 1 0 0 1 2 0v4M7.5 7V2.5a1 1 0 0 1 2 0V7M9.5 7V3.5a1 1 0 0 1 2 0v4M11.5 8V5.5a1 1 0 0 1 2 0V10c0 2.5-2 4.5-4.5 4.5h-1c-1.5 0-2.5-.5-3.5-1.5L2.2 10.6a1 1 0 0 1 1.5-1.3L5.5 11V8.5"
      {...fs(c.paper, c.line)}
      {...round}
    />
  ),
  zoomIn: make(
    'zoomIn',
    <>
      {lens}
      <path d="M4 6h5v1H4zM6 4h1v5H6z" fill={c.blueDark} />
    </>
  ),
  zoomOut: make(
    'zoomOut',
    <>
      {lens}
      <path d="M4 6h5v1H4z" fill={c.blueDark} />
    </>
  ),

  // ---- 레이어·패널 ----
  eye: make(
    'eye',
    <>
      <g {...fs(c.paper, c.line)}>{eye}</g>
      <circle cx={8} cy={8} r={3} fill={c.blue} />
      <circle cx={8} cy={8} r={1.5} fill={c.ink} />
      <rect x={8} y={6} width={1} height={1} fill={c.paper} />
    </>
  ),
  eyeOff: make(
    'eyeOff',
    <>
      <g {...fs(c.paper, c.lineLight)}>{eye}</g>
      <path d="M2.5 13.5l11-11" {...st(c.line)} />
    </>
  ),
  folder: make('folder', folder),
  folderOpen: make(
    'folderOpen',
    <>
      <path d="M.5 13.5v-12h5l2 2h6v10z" {...fs(c.yellow, c.yellowDark)} />
      <path d="M.5 13.5l3-7h12l-3 7z" {...fs(c.yellowLight, c.yellowDark)} strokeLinejoin="round" />
    </>
  ),
  folderNew: make(
    'folderNew',
    <>
      {folder}
      {plusBadge}
    </>
  ),
  pageNew: make(
    'pageNew',
    <>
      {page}
      <path d="M4.5 6.5h4M4.5 8.5h4" {...st(c.lineLight)} />
      {plusBadge}
    </>
  ),
  add: make('add', <path d="M6.5 2.5h3v4h4v3h-4v4h-3v-4h-4v-3h4z" {...fs(c.green, c.greenDark)} />),
  trash: make(
    'trash',
    <>
      <path d="M6.5 3.5v-2h3v2" {...st(c.redDark)} />
      <path d="M3.5 5.5l1 9h7l1-9" {...fs(c.redLight, c.redDark)} strokeLinejoin="round" />
      <path d="M6.5 7.5v5M9.5 7.5v5" {...st(c.red)} />
      <rect x={2.5} y={3.5} width={11} height={2} {...fs(c.red, c.redDark)} />
    </>
  ),
  lock: make(
    'lock',
    <>
      <path d="M5.5 7.5V5a2.5 2.5 0 0 1 5 0v2.5" {...st(c.line)} />
      <rect x={3.5} y={7.5} width={9} height={7} {...fs(c.yellow, c.yellowDark)} />
      <rect x={7} y={10} width={2} height={2} fill={c.yellowDark} />
    </>
  ),
  checker: make(
    'checker',
    <>
      <rect x={1.5} y={1.5} width={13} height={13} {...fs(c.paper, c.line)} />
      <path d="M2 2h3v3H2zM8 2h3v3H8zM5 5h3v3H5zM11 5h3v3h-3zM2 8h3v3H2zM8 8h3v3H8zM5 11h3v3H5zM11 11h3v3h-3z" fill={c.lineLight} />
    </>
  ),
  grid: make(
    'grid',
    <>
      <rect x={1.5} y={1.5} width={13} height={13} {...fs(c.paper, c.line)} />
      <path d="M5.5 2v12M10.5 2v12M2 5.5h12M2 10.5h12" {...st(c.tealDark)} />
    </>
  ),
  tune: make(
    'tune',
    <>
      <path d="M1 3.5h14M1 8.5h14M1 13.5h14" {...st(c.lineLight)} />
      <rect x={3.5} y={1.5} width={3} height={4} {...fs(c.blue, c.blueDark)} />
      <rect x={9.5} y={6.5} width={3} height={4} {...fs(c.orange, c.orangeDark)} />
      <rect x={5.5} y={11.5} width={3} height={4} {...fs(c.green, c.greenDark)} />
    </>
  ),
  contrast: make(
    'contrast',
    <>
      <circle cx={8} cy={8} r={6.5} fill={c.paper} />
      <path d="M8 1.5a6.5 6.5 0 0 0 0 13z" fill={c.ink} />
      <circle cx={8} cy={8} r={6.5} {...st(c.ink)} />
    </>
  ),
  mask: make(
    'mask',
    <>
      <rect x={1.5} y={2.5} width={13} height={11} {...fs(c.lineLight, c.line)} />
      <circle cx={8} cy={8} r={3.5} {...fs(c.paper, c.line)} />
    </>
  ),
  sparkle: make(
    'sparkle',
    <>
      {sparkle}
      <path d="M12.5 9.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill={c.orange} />
    </>
  ),
  camera: make(
    'camera',
    <>
      <path d="M5.5 4.5l1-2h3l1 2" {...fs(c.paperShade, c.line)} strokeLinejoin="round" />
      <rect x={1.5} y={4.5} width={13} height={9} {...fs(c.paperShade, c.line)} />
      <circle cx={8} cy={9} r={2.5} {...fs(c.blue, c.blueDark)} />
      <rect x={12} y={6} width={1} height={1} fill={c.yellowDark} />
    </>
  ),
  bucket: make(
    'bucket',
    <>
      <path d="M4.5 6.5C4.5 2.5 11.5 2.5 11.5 6.5" {...st(c.line)} />
      <path d="M3.5 6.5h9l-1 8h-7z" {...fs(c.paperShade, c.line)} strokeLinejoin="round" />
      <rect x={4} y={7} width={8} height={2} fill={c.blue} />
    </>
  ),

  // ---- 도구 옵션 줄 ----
  flipH: make('flipH', flip),
  flipV: make('flipV', rot90(flip)),
  alignLeft: make('alignLeft', alignLeft),
  alignHCenter: make('alignHCenter', alignCenter),
  alignRight: make('alignRight', alignRight),
  alignTop: make('alignTop', rot90(alignLeft)),
  alignVCenter: make('alignVCenter', rot90(alignCenter)),
  alignBottom: make('alignBottom', rot90(alignRight)),
  distributeH: make('distributeH', distribute),
  distributeV: make('distributeV', rot90(distribute)),

  // ---- 파일·변환 ----
  sidebar: make(
    'sidebar',
    <>
      <rect x={0.5} y={1.5} width={15} height={13} {...fs(c.paper, c.line)} />
      <rect x={1} y={2} width={5} height={12} fill={c.blueLight} />
      <path d="M6.5 2v12" {...st(c.line)} />
    </>
  ),
  undo: make('undo', undoArrow),
  redo: make('redo', mirrorX(undoArrow)),
  rotateCw: make('rotateCw', rotateArrow),
  rotateCcw: make('rotateCcw', mirrorX(rotateArrow)),
  pdf: make(
    'pdf',
    <>
      <path d="M3.5.5h6l4 4v11h-10z" {...fs(c.paper, c.line)} />
      <path d="M9.5.5v4h4" {...fs(c.paperShade, c.line)} />
      <rect x={0.5} y={7.5} width={12} height={6} {...fs(c.red, c.redDark)} />
      {/* P D F 3×4 픽셀 글자 */}
      <g color={c.paper}>{pixels(['###.##..###', '#.#.#.#.#..', '###.#.#.##.', '#...##..#..'], 1, 9)}</g>
    </>
  ),
  image: make('image', picture),
  images: make(
    'images',
    <>
      <rect x={3.5} y={0.5} width={12} height={10} {...fs(c.paper, c.line)} />
      <rect x={0.5} y={3.5} width={12} height={10} {...fs(c.blueLight, c.line)} />
      <path d="M1 13l3.5-4 2.5 2.5 2-2 3 3.5z" fill={c.green} />
      <path d="M1 13l3.5-4 2.5 2.5 2-2 3 3.5" {...st(c.greenDark)} strokeLinejoin="round" />
      <circle cx={9} cy={6.5} r={1.5} fill={c.yellow} />
    </>
  ),
  appIcon: make(
    'appIcon',
    <>
      <rect x={1.5} y={2.5} width={13} height={11} {...fs(c.paper, c.line)} />
      <rect x={2} y={3} width={12} height={2} fill={c.blue} />
      <rect x={4.5} y={7.5} width={4} height={4} {...fs(c.orangeLight, c.orangeDark)} />
    </>
  ),
  vector: make(
    'vector',
    <>
      <path d="M2.5 12.5C4 5 9 12 13.5 3.5" {...st(c.purple)} />
      <rect x={1.5} y={11.5} width={2} height={2} {...fs(c.paper, c.purpleDark)} />
      <rect x={12.5} y={2.5} width={2} height={2} {...fs(c.paper, c.purpleDark)} />
    </>
  ),
  merge: make(
    'merge',
    <>
      <path d="M4 15v-4l4-4 4 4v4M8 7V4" {...st(c.purple, 2)} strokeLinejoin="round" />
      <path d="M4.5 4.5L8 1l3.5 3.5z" fill={c.purpleDark} />
    </>
  ),
  resize: make(
    'resize',
    <>
      <rect x={0.5} y={2.5} width={15} height={11} {...fs(c.paper, c.line)} />
      <path d="M2.5 8.5v-4h4M13.5 7.5v4h-4" {...st(c.orangeDark)} />
      <path d="M3 5l3 3M13 11l-3-3" {...st(c.orange)} />
    </>
  ),
  canvasSize: make(
    'canvasSize',
    <>
      <path d="M.5 4V.5H4M12 .5h3.5V4M15.5 12v3.5H12M4 15.5H.5V12" {...st(c.line)} />
      <rect x={4.5} y={4.5} width={7} height={7} {...fs(c.blueLight, c.blueDark)} />
    </>
  ),
  grayscale: make(
    'grayscale',
    <>
      <rect x={1.5} y={1.5} width={13} height={13} {...fs(c.paper, c.ink)} />
      <path d="M14 2v12H2z" fill={c.ink} />
    </>
  ),
  scan: make(
    'scan',
    <>
      <path d="M.5 4V.5H4M12 .5h3.5V4M15.5 12v3.5H12M4 15.5H.5V12" {...st(c.line)} />
      <rect x={3.5} y={2.5} width={9} height={11} {...fs(c.paper, c.line)} />
      <path d="M5.5 4.5h5M5.5 11.5h5" {...st(c.lineLight)} />
      <rect x={1} y={7} width={14} height={2} fill={c.teal} />
    </>
  ),
  filter: make(
    'filter',
    <>
      <circle cx={8} cy={8} r={2} fill={c.blueDark} />
      <circle cx={8} cy={3.5} r={1.5} fill={c.blue} />
      <circle cx={8} cy={12.5} r={1.5} fill={c.blue} />
      <circle cx={3.5} cy={8} r={1.5} fill={c.blue} />
      <circle cx={12.5} cy={8} r={1.5} fill={c.blue} />
      <circle cx={4} cy={4} r={1} fill={c.lineLight} />
      <circle cx={12} cy={4} r={1} fill={c.lineLight} />
      <circle cx={4} cy={12} r={1} fill={c.lineLight} />
      <circle cx={12} cy={12} r={1} fill={c.lineLight} />
    </>
  ),
  watermark: make(
    'watermark',
    <>
      <rect x={0.5} y={2.5} width={15} height={11} {...fs(c.paper, c.line)} />
      <path d="M2.5 5.5h6M2.5 7.5h8" {...st(c.lineLight)} />
      <rect x={8.5} y={8.5} width={5} height={3} {...fs(c.blueLight, c.blue)} />
    </>
  )
}

/** 단색 픽셀 글리프 (currentColor) */
export const Glyph = {
  /** 메뉴 체크 ✓ (7×7) */
  check: make('check', pixels(['......#', '.....##', '#...###', '##.###.', '#####..', '.###...', '..#....'], 4, 5)),
  /** 콤보·드롭다운 ▾ (7×4) */
  caretDown: make('caretDown', pixels(['#######', '.#####.', '..###..', '...#...'], 4, 6)),
  caretUp: make('caretUp', pixels(['...#...', '..###..', '.#####.', '#######'], 4, 6)),
  /** 하위 메뉴·펼치기 ▸ (4×7) */
  caretRight: make('caretRight', pixels(['#...', '##..', '###.', '####', '###.', '##..', '#...'], 6, 4)),
  caretLeft: make('caretLeft', pixels(['...#', '..##', '.###', '####', '.###', '..##', '...#'], 6, 4)),
  /** 작은 + (7×7 격자) — 견본 더하기처럼 좁은 칸 */
  plus: make('plus', pixels(['...#...', '...#...', '...#...', '#######', '...#...', '...#...', '...#...']), 7),
  /** 가는 ✕ (8×8 격자) — 탭·목록 행 닫기 */
  close: make('close', pixels(['#......#', '.#....#.', '..#..#..', '...##...', '...##...', '..#..#..', '.#....#.', '#......#']), 8),
  /** 클리핑 표시 ↳ */
  clip: make(
    'clip',
    <>
      <path d="M4.5 3v7.5H12" fill="none" stroke="currentColor" />
      {pixels(['#..', '##.', '###', '##.', '#..'], 10, 8)}
    </>
  ),
  /** 전경/배경 바꾸기 ⇅ (14×14 격자) */
  swap: make(
    'swap',
    pixels([
      '..............',
      '...#......#...',
      '..###.....#...',
      '.#####....#...',
      '...#......#...',
      '...#......#...',
      '...#......#...',
      '...#......#...',
      '...#......#...',
      '...#......#...',
      '...#....#####.',
      '...#.....###..',
      '...#......#...',
      '..............'
    ]),
    14
  ),
  /** 내려받기(저장) — 주 버튼 위 흰 글리프 */
  download: make(
    'download',
    pixels(
      [
        '.......##.......',
        '.......##.......',
        '.......##.......',
        '.......##.......',
        '.......##.......',
        '....########....',
        '.....######.....',
        '......####......',
        '.......##.......',
        '..#..........#..',
        '..#..........#..',
        '..############..'
      ],
      0,
      2
    )
  )
}
