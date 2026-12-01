/**
 * sh-design-system 0.1.3 (brand-compositor) 계약 회귀 검사 — 루트 DESIGN.md.
 * 토큰이 디자인 시스템 생성 파일과 같은지, 회색 기본 스킨·맑은 고딕·10px 이상 정수 글자·두 색 아이콘 규칙이 지켜지는지 본다.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import * as sh from '../design-tokens/js/tokens.js'
import { color, font, size, icon, chrome, loadSkin, DEFAULT_SKIN } from '../src/renderer/src/styles/tokens'
import { SKINS, type ChromeSkin } from '../src/renderer/src/styles/skins'

const RENDERER = join(__dirname, '../src/renderer/src')

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    if (statSync(p).isDirectory()) return sources(p)
    return /\.(tsx?|css)$/.test(n) ? [p] : []
  })
}

test('설치된 디자인 시스템은 0.1.3 brand-compositor', () => {
  const cfg = JSON.parse(readFileSync(join(__dirname, '../sh-ds.json'), 'utf8'))
  assert.equal(cfg.version, '0.1.3')
  assert.equal(cfg.theme, 'brand-compositor')
})

test('앱 토큰은 디자인 시스템 값을 그대로 쓴다 (브랜드 파랑 #336ef1)', () => {
  assert.equal(color.accent, '#336ef1')
  assert.equal(color.accent, sh.colorAccent)
  assert.equal(color.hoverEdge, sh.colorHoverEdge)
  assert.equal(color.dangerSubtle, sh.colorDangerSubtle)
  assert.equal(size.scrollbar, 12)
  assert.equal(size.tab, 24)
  assert.equal(size.iconLarge, 32)
  assert.equal(Object.keys(icon).length, 26)
  for (const v of Object.values(icon)) assert.match(v, /^#[0-9A-Fa-f]{6}$/)
})

test('UI 글꼴은 맑은 고딕이 먼저이고 돋움을 쓰지 않는다', () => {
  assert.match(font.sans, /^'Malgun Gothic'/)
  assert.doesNotMatch(font.sans, /돋움|Dotum/)
})

test('글자 크기는 10px 이상 정수', () => {
  for (const k of ['xs', 'md', 'lg', 'xl', 'xxl'] as const) {
    assert.ok(Number.isInteger(font[k]) && font[k] >= 10, `${k}=${font[k]}`)
  }
  for (const file of sources(RENDERER)) {
    const src = readFileSync(file, 'utf8')
    for (const m of src.matchAll(/fontSize:\s*'?(\d+(?:\.\d+)?)/g)) {
      const n = Number(m[1])
      assert.ok(Number.isInteger(n) && n >= 10, `${file}: fontSize ${m[1]}`)
    }
    for (const m of src.matchAll(/\.font = `(\d+(?:\.\d+)?)px/g)) assert.ok(Number(m[1]) >= 10, `${file}: canvas font ${m[1]}px`)
  }
})

test('크롬 글꼴에 돋움이 없다 (문자 도구 글꼴 목록은 사용자 문서용이라 예외)', () => {
  for (const file of sources(RENDERER)) {
    const lines = readFileSync(file, 'utf8').split('\n')
    lines.forEach((line, i) => {
      const comment = /^\s*(\*|\/\/|\/\*)/.test(line)
      if (!comment && /Dotum|돋움/.test(line) && !/const FONTS = /.test(line)) assert.fail(`${file}:${i + 1} ${line.trim()}`)
    })
  }
})

test('기본 크롬 스킨은 회색이고 스킨 표는 디자인 시스템 크롬 값과 같다', () => {
  assert.equal(DEFAULT_SKIN, 'gray')
  // 노드에는 localStorage 가 없다 → 기본값
  assert.equal(loadSkin(), 'gray')
  const keys = Object.keys(chrome) as (keyof ChromeSkin)[]
  for (const [name, skin] of Object.entries(SKINS)) assert.deepEqual(Object.keys(skin).sort(), [...keys].sort(), name)
  for (const k of keys) {
    const t = (sh as Record<string, string>)[`colorChrome${k[0].toUpperCase()}${k.slice(1)}`]
    assert.equal(SKINS.gray[k], t.toLowerCase(), k)
  }
})

test('옛 버전이 저절로 저장한 파랑은 기본 회색으로, 고른 스킨은 그대로', () => {
  const store = new Map<string, string>()
  const g = globalThis as { localStorage?: unknown }
  g.localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) }
  try {
    store.set('sc.skin', 'blue')
    assert.equal(loadSkin(), 'gray')
    store.set('sc.skin.chosen', '1')
    assert.equal(loadSkin(), 'blue')
    store.clear()
    store.set('sc.skin', 'green')
    assert.equal(loadSkin(), 'green')
  } finally {
    delete g.localStorage
  }
})

test('아이콘은 두 색 팔레트만 쓰고 MUI 단색 아이콘을 쓰지 않는다', () => {
  const icons = readFileSync(join(RENDERER, 'components/icons.tsx'), 'utf8')
  assert.doesNotMatch(icons, /#[0-9a-fA-F]{3,8}\b/, 'icons.tsx 에 hex 리터럴')
  for (const file of sources(RENDERER)) assert.doesNotMatch(readFileSync(file, 'utf8'), /@mui\/icons-material/, file)
})
