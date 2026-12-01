# DESIGN.md - SH Compositor 디자인 계약

자매 앱(sh-messenger · remote-assist · sh-web-editor · 파일 변환기)과 같은 **클래식 업무 UI**.
베이스 계약은 **sh-design-system 0.1.3 의 sh-classic** (`.claude/data/references/sh-classic/DESIGN.md`, `sh-ds` 가 복사한 원본, 고치지 않는다)이고
테마는 **`brand-compositor`** (`sh-ds.json`). 이 문서는 베이스 위에 이 앱에서 정한 것만 적는다. 둘이 다르면 베이스 계약이 이긴다.

값은 `design-tokens/js/tokens.js`(생성 파일) 에서 오고, 앱 코드는 `src/renderer/src/styles/tokens.ts` 를 통해서만 쓴다.
디자인 시스템을 올릴 때: `node <sh-design-system>/bin/sh-ds.mjs update` → `npm test`(`test/design-system.test.ts` 가 값·규칙을 대조).

## 원칙

1. **반경 0, 1px 선, 맑은 고딕 12px** - 둥근 카드·큰 그림자·여백 넉넉한 웹 스타일 금지. 돋움은 UI 글꼴로 쓰지 않는다(굵은 글꼴이 없어 12px 굵게가 번진다).
   작은 글자(눈금자 숫자·배지·자르기 크기 표시)도 10px 이상 정수 px.
2. **색은 캔버스(그림)를 위해 아낀다** - 크롬은 회색·흰색, 강조 파랑은 주 버튼·선택 행·포커스에만.
   강조색은 브랜드 `#3b74f2` 를 흰 글자 대비 4.5 에 맞춘 `#336ef1` (`color.accent`). 이미지를 보는 스테이지는 어두운 회색(`color.viewer`), 투명은 어두운 체커.
3. **밀도** - 컨트롤 24px, 행 22px, 탭 24px, 도구 레일 36px. Photoshop·Compositor 만큼 조밀하게.
4. **모든 기능은 메뉴에도 있다** - 도구 버튼·패널 버튼에만 있는 기능 금지. 단축키는 메뉴 오른쪽에 표시.
5. **스킨** - 크롬 색은 `chrome.*` CSS 변수(`--k-*`)로만 참조한다. 기본은 **회색**, 보기 → 스킨에서 13종(파랑 포함)을 고른다.
   스킨 표 `styles/skins.ts` 는 디자인 시스템 스킨 테마 값에서 만든다(손으로 고치지 않는다).

## 화면 골격 (Compositor 구조 × 클래식 껍데기)

```
TitleBar 28     앱 아이콘 · SH Compositor - 문서 이름 *            ─ □ ✕   (frame:false, 앱이 그림)
MenuBar 22      파일 편집 이미지 레이어 선택 필터 보기 간편 AI 도움말
ToolHeader 32   [도구 이름] │ 도구별 옵션 (Compositor 도구 헤더, 높이 고정)
┌ToolRail 36┬ TabStrip 26 (탭 24) ───────────────┬┬ 레이어 패널 (폭 조절 200~520)
│ 도구      │ CanvasView (WebGL2 + 오버레이)     ││  패널 탭 24 / 목록 / 버튼 줄
│ 전경/배경 │                                    ││ 작업 내역
└───────────┴────────────────────────────────────┴┴────────────
StatusBar 22    도구 안내·진행 │ 크기·dpi │ 레이어 수 │ 선택 크기 │ 배율 │ 제작 크레딧
```

## 부품

| 부품 | 위치 | 규칙 |
|---|---|---|
| 베벨 버튼 | theme.ts MuiButton, bar.tsx `bevelSx` | 흰색에서 회색 면, 테두리 control-border, 호버 hover-edge 1px, 눌림 pressed 면 |
| 도구 버튼 | ToolRail, bar.tsx `ToolButton` | 평면, 호버 = 흰 면 + hover-edge, 켜짐 = pressed 면 + toolbar-edge. 아이콘 색은 바꾸지 않는다 |
| 구분선 | bar.tsx `GDivider`, 도구 레일 묶음 | 1px separator 단선, 높이 18, 좌우 4. 흰 하이라이트 없음 |
| 대화상자 | dialogs/parts.tsx `ClassicDialog` | 제목 띠 28 · 13px 굵게(끌어 이동) + 상태 줄 면 버튼 줄, Enter 확인 · Esc 취소, 덮개 15% 검정 |
| 그룹 박스 | `GroupBox` | fieldset + legend |
| 탭 | TabStrip, panels/PanelTabs, dialogs/tabs.tsx | 높이 24 고정. 활성 = 흰 면 + frame 테두리(아래선 없이 본문과 이어짐), 비활성 = 상태 줄 면 + 보조 글자색. 선택해도 굵기·크기 그대로 |
| 문서 탭 닫기 | TabStrip | 15×15 가는 ✕, 호버 = danger 면 + 흰 ✕. 저장 안 함 = 6px accent 점 |
| 입력·콤보 | theme.ts MuiOutlinedInput·MuiSelect | 호버 테두리 hover-edge, 포커스 accent. 콤보 화살표 7×4 픽셀 삼각형(`Glyph.caretDown`) |
| 체크박스·라디오 | base.css `input[type=checkbox/radio]` | 13px 흰 상자 + border-strong, 켜짐 = 글자색 체크·점 (accent 채움 아님) |
| 목록 행 | LayersPanel | 선택 = `accentSubtle`, 다중 선택 보조 = `hover`, 끌어 놓기 = 2px accent 선 |
| 상태 줄 칸 | chrome/StatusBar | 오목한 칸(위·왼 어두운 선) |
| 스크롤바 | base.css | 폭 12, 베벨 엄지 + border-strong, 화살표 없음 |

## 아이콘 (`components/icons.tsx`)

- **두 색 평면 아이콘** `Ico.*`: 도구 레일·도구 옵션 줄·패널 버튼·레이어 표시. 16×16 격자, 1px 윤곽은 x.5 좌표, 면의 가장자리는 정수 좌표.
  색은 `icon.*` 팔레트(`--sh-color-icon-*` 26색)만. 밝은 면 + 같은 색의 진한 윤곽, 종이는 paper + line.
  의미 색: 파랑 = 입력·문서 동작, 초록 = 추가, 빨강 = 삭제, 보라 = 구조(개체 선택), 주황 = 변형·손잡이, 노랑 = 강조·폴더·잠금.
- **단색 글리프** `Glyph.*`: 메뉴 체크·콤보 ▾·하위 메뉴 ▸·닫기 ✕·클리핑 ↳·⇅. 픽셀 단위, `currentColor`(호버·선택 때 글자색과 함께 바뀐다).
- 비활성 = 불투명도 0.35(`disabledIconSx`), 켜짐 = 버튼 면. 버튼 sx 에서 `& svg` 색을 덮지 않는다.
- 크기는 16(또는 2배 32)만. 17·18 같은 비정수 배율은 흐려진다. 타이틀바 창 버튼 글리프(10×10)는 `chrome/TitleBar.tsx` 그대로.
- 직접 그린 그림이다. 남의 제품 아이콘 이미지·모양을 옮기지 않는다.

## 금지

- 컴포넌트 sx 에 색·크기 리터럴 (토큰만). 예외: 캔버스 위 오버레이(개미 행진·핸들·안내선)와 사용자 문서 색(팔레트·기본 흑백).
- `@mui/icons-material` 단색 아이콘 (`test/design-system.test.ts` 가 막는다).
- 탭 선택 시 굵게·크게, 탭 밑줄.
- 사용자 얼굴 사진 (아이콘·인스톨러·UI 어디에도). 서명 이미지·이름 크레딧만.
