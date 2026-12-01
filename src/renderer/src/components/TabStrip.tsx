import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import { editor, useEditor } from '../editor/store'
import { requestCloseTab } from '../editor/actions'
import { ui } from '../theme'
import { Glyph } from './icons'

const { color, chrome, size, space, font, surface } = ui

/**
 * 문서 탭 — Compositor `ProjectWorkspace` 탭. 가운데 클릭 = 닫기, ● = 저장 안 함.
 * DESIGN.md §4.4: 높이 24 고정, 선택해도 크기·굵기가 그대로이고 면·글자 색만 바뀐다. 활성 = 흰 면(아래선 없이 본문과 이어짐),
 * 비활성 = 상태 줄 면 + 보조 글자색. 닫기 15×15 가는 ✕, hover 시 빨간 면 + 흰 ✕.
 */
export default function TabStrip(): JSX.Element | null {
  const tabs = useEditor((s) => s.tabs)
  const active = useEditor((s) => s.activeTabId)
  if (tabs.length === 0) return null
  return (
    <Box
      role="tablist"
      aria-label="문서"
      sx={{
        height: size.tab + 2,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'flex-end',
        gap: '2px',
        px: `${space.sm}px`,
        background: surface.toolbar,
        borderBottom: `1px solid ${chrome.frame}`,
        overflowX: 'auto',
        overflowY: 'hidden',
        scrollbarWidth: 'none'
      }}
    >
      {tabs.map((t) => {
        const on = t.id === active
        const dirty = editor.isDirty(t)
        return (
          <Box
            key={t.id}
            role="tab"
            aria-selected={on}
            title={t.path ?? t.name}
            onMouseDown={(e) => {
              if (e.button === 1) {
                e.preventDefault()
                requestCloseTab(t.id)
              }
            }}
            onClick={() => editor.switchTab(t.id)}
            sx={{
              height: size.tab,
              display: 'flex',
              alignItems: 'center',
              gap: `${space.sm}px`,
              pl: `${space.base}px`,
              pr: '2px',
              maxWidth: 220,
              flexShrink: 0,
              cursor: 'default',
              border: `1px solid ${chrome.frame}`,
              borderBottomColor: on ? color.canvas : chrome.frame,
              mb: '-1px',
              background: on ? color.canvas : surface.status,
              color: on ? color.text : color.textSecondary,
              fontWeight: font.regular,
              ...(on ? null : { '&:hover': { borderTopColor: color.hoverEdge, borderLeftColor: color.hoverEdge, borderRightColor: color.hoverEdge } })
            }}
          >
            <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {t.name}
            </Box>
            {dirty && <Box component="span" aria-label="저장 안 함" title="저장하지 않은 변경이 있습니다" sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: color.accent, flexShrink: 0 }} />}
            <ButtonBase
              aria-label={`${t.name} 닫기`}
              onClick={(e) => {
                e.stopPropagation()
                requestCloseTab(t.id)
              }}
              sx={{ width: 15, height: 15, flexShrink: 0, color: color.textSecondary, '&:hover': { bgcolor: color.danger, color: color.textOnAccent } }}
            >
              <Glyph.close />
            </ButtonBase>
          </Box>
        )
      })}
    </Box>
  )
}
