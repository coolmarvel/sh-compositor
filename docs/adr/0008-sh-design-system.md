---
title: ADR-0008 디자인 토큰을 sh-design-system 0.1.3 (brand-compositor) 에서 받는다
created: 2026-12-01
status: accepted
---

# ADR-0008: 디자인 토큰을 sh-design-system 0.1.3 (brand-compositor) 에서 받는다

## 상태

Accepted (v1.2.3)

## 맥락

이 앱의 색·크기·글꼴은 `styles/tokens.ts` 에 손으로 적은 값이었고(파일 변환기에서 복사), 크롬 스킨은 sh-web-editor 의 스킨 CSS 에서 만든 표였다.
자매 앱의 공통 계약은 그사이 `~/sh-design-system`(sh-classic) 으로 모였고 0.1.3 에서 바뀐 것이 많다:
UI 글꼴을 돋움에서 맑은 고딕으로, 크롬 기본을 파랑에서 회색으로, 10px 미만·비정수 글자 금지, 데스크톱 아이콘은 두 색 평면 그림(26색 팔레트).
사용자 지시(2026-12-01): 디자인 시스템을 쓰는 모든 앱에 0.1.3 을 적용하고, 맞지 않는 곳은 앱에 맞게 고친다.

## 결정

- `sh-ds init --platform css,js --theme brand-compositor` 결과(`design-tokens/`, `sh-ds.json`, `.claude/data/references/sh-classic/DESIGN.md`)를 저장소에 둔다.
  `brand-compositor` 는 이 앱의 브랜드 파랑(`#3b74f2`)을 흰 글자 대비 4.5 로 맞춘 `#336ef1` 을 강조색으로 쓰는 테마다.
- `styles/tokens.ts` 는 값을 적지 않고 `design-tokens/js/tokens.js` 를 import 해서 앱 이름(`color.accent`, `size.ctlMd` ...)으로 묶기만 한다.
  디자인 시스템에 없는 앱 전용 값(파일 목록 행 34, 사이드바 220, 썸네일 26)만 여기 둔다.
- 스킨 표 `styles/skins.ts` 는 디자인 시스템의 스킨 테마(`dist/skin-*`) 값으로 다시 만들고(`toolbarHairline`·`tabDivider` 추가), 기본을 회색으로 바꾼다.
- 아이콘은 `@mui/icons-material` 을 걷어내고 `components/icons.tsx` 의 직접 그린 그림(두 색 `Ico`, 단색 픽셀 `Glyph`)으로 바꾼다.
- `test/design-system.test.ts` 가 토큰 값·기본 스킨·글꼴·글자 크기·아이콘 규칙을 검사한다.

## 근거

- 값을 복사해 두면 디자인 시스템이 바뀔 때마다 앱마다 손으로 맞춰야 하고 이미 어긋나 있었다(강조색·danger-subtle·스크롤바 14px 등).
  생성 파일을 import 하면 `sh-ds update` 한 번으로 따라간다.
- CSS 변수(`tokens.css`)를 직접 쓰는 방법도 있었지만 MUI 테마는 JS 값을 받아야 하고, 지금 코드는 `ui.color.*` 객체를 쓰고 있어 JS 쪽이 바꿀 곳이 적다.
- 아이콘 라이브러리(Lucide 등)는 단색 선 아이콘이라 0.1.3 의 두 색 평면 계약에 맞지 않는다. 필요한 70여 개를 16 격자에 직접 그렸다.

## 결과

- 크롬이 회색으로 바뀐다(예전 기본 파랑은 보기 → 스킨에서 고를 수 있다). 이미 스킨을 고른 사용자는 고른 스킨을 그대로 본다.
- 탭은 높이 24 고정·보통 굵기, 문서 탭 줄은 24 에서 26 으로, 패널 탭 줄은 22 에서 27 로 높아졌다.
- 파일 변환기와 공유하던 `styles/`·`bar.tsx`·대화상자 부품은 같은 방식으로 함께 바꿨다(`components/icons.tsx` 도 같은 파일).
- `design-tokens/` 는 손으로 고치지 않는다. 값이 필요하면 sh-design-system 에 토큰을 추가한다.
