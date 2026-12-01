import { useState } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import { ui } from '../../theme'

const { color, chrome, size, space, font, surface } = ui

/**
 * 패널 묶음 — 위에 탭(포토샵 패널 그룹처럼), 아래에 고른 패널. 고른 탭은 기억한다.
 * 탭은 높이 24 고정, 선택해도 굵기가 그대로이고 면·글자 색만 바뀐다 (DESIGN.md §4.4).
 */
export default function PanelTabs({ id, tabs }: { id: string; tabs: { key: string; label: string; render: () => JSX.Element }[] }): JSX.Element {
  const storeKey = `sc.panel.${id}`
  const [cur, setCur] = useState<string>(() => {
    try {
      const v = localStorage.getItem(storeKey)
      return tabs.some((t) => t.key === v) ? v! : tabs[0].key
    } catch {
      return tabs[0].key
    }
  })
  const pick = (k: string): void => {
    setCur(k)
    try {
      localStorage.setItem(storeKey, k)
    } catch {
      /* 무시 */
    }
  }
  const active = tabs.find((t) => t.key === cur) ?? tabs[0]
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }}>
      <Box
        role="tablist"
        sx={{
          // 위 테두리 1 + 틈 2 + 탭 24 - 본문과 겹치는 1 + 아래 테두리 1
          height: size.tab + 3,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'flex-end',
          gap: '1px',
          px: '2px',
          // 패널이 좁으면 탭 줄을 가로로 밀어 본다 (탭 글자가 잘리거나 줄바꿈되지 않게)
          overflowX: 'auto',
          overflowY: 'hidden',
          scrollbarWidth: 'none',
          background: surface.toolbar,
          borderTop: `1px solid ${chrome.frame}`,
          borderBottom: `1px solid ${chrome.frame}`
        }}
      >
        {tabs.map((t) => (
          <ButtonBase
            key={t.key}
            role="tab"
            aria-selected={t.key === active.key}
            onClick={() => pick(t.key)}
            sx={{
              height: size.tab,
              px: `${space.md}px`,
              flexShrink: 0,
              mb: '-1px',
              fontSize: font.md,
              fontWeight: font.regular,
              border: `1px solid ${chrome.frame}`,
              borderBottomColor: t.key === active.key ? color.canvas : chrome.frame,
              background: t.key === active.key ? color.canvas : surface.status,
              color: t.key === active.key ? color.text : color.textSecondary,
              whiteSpace: 'nowrap',
              ...(t.key === active.key ? null : { '&:hover': { borderTopColor: color.hoverEdge, borderLeftColor: color.hoverEdge, borderRightColor: color.hoverEdge } })
            }}
          >
            {t.label}
          </ButtonBase>
        ))}
      </Box>
      <Box sx={{ flex: 1, minHeight: 0, bgcolor: color.canvas }}>{active.render()}</Box>
    </Box>
  )
}
