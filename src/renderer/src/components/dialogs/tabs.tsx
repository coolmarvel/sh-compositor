import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import { ui } from '../../theme'

const { color, chrome, size, space, font, surface } = ui

/**
 * 클래식 탭 — 높이 24 고정. 활성 = 흰 면 + 테두리(아래선 없음, 본문과 이어짐), 비활성 = 상태 줄 면 + 보조 글자색.
 * 선택해도 크기·굵기가 변하지 않는다 (DESIGN.md §4.4).
 */
export function ClassicTabs<T extends string>({ value, onChange, tabs }: { value: T; onChange: (t: T) => void; tabs: { key: T; label: string }[] }): JSX.Element {
  return (
    <Box role="tablist" sx={{ display: 'flex', alignItems: 'flex-end', gap: '2px', borderBottom: `1px solid ${chrome.frame}`, mb: `-${space.xs}px` }}>
      {tabs.map((t) => (
        <ButtonBase
          key={t.key}
          role="tab"
          aria-selected={value === t.key}
          onClick={() => onChange(t.key)}
          sx={{
            height: size.tab,
            px: `${space.base + 2}px`,
            fontSize: font.md,
            whiteSpace: 'nowrap',
            border: `1px solid ${chrome.frame}`,
            borderBottomColor: value === t.key ? color.canvas : chrome.frame,
            mb: '-1px',
            background: value === t.key ? color.canvas : surface.status,
            color: value === t.key ? color.text : color.textSecondary,
            fontWeight: font.regular,
            ...(value === t.key ? null : { '&:hover': { borderTopColor: color.hoverEdge, borderLeftColor: color.hoverEdge, borderRightColor: color.hoverEdge } })
          }}
        >
          {t.label}
        </ButtonBase>
      ))}
    </Box>
  )
}
