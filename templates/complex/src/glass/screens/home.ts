import type { GlassAction, GlassNavState } from 'even-toolkit/types'
import type { GlassScreen } from 'even-toolkit/glass-screen-router'
import { buildScrollableList } from 'even-toolkit/glass-display-builders'
import { moveHighlight } from 'even-toolkit/glass-nav'
import { glassHeader, line } from 'even-toolkit/types'
import { fieldJoin } from 'even-toolkit/glass-format'
import type { AppActions, AppSnapshot } from '../shared'

export const homeScreen: GlassScreen<AppSnapshot, AppActions> = {
  display(snapshot, nav) {
    const selected = snapshot.items[snapshot.selected] ?? snapshot.items[0]
    return {
      lines: [
        ...glassHeader(snapshot.appName),
        line(fieldJoin(`${snapshot.focusMinutes}m`, snapshot.quietMode && 'quiet'), 'meta'),
        line(selected?.detail ?? 'No active item', 'meta'),
        ...buildScrollableList({
          items: snapshot.items,
          highlightedIndex: nav.highlightedIndex,
          maxVisible: 5,
          formatter: (item) => `${item.title} ${item.status === 'blocked' ? '!' : ''}`,
        }),
      ],
    }
  },

  action(action: GlassAction, nav: GlassNavState, snapshot, ctx) {
    if (action.type === 'HIGHLIGHT_MOVE') {
      return {
        ...nav,
        highlightedIndex: moveHighlight(nav.highlightedIndex, action.direction, snapshot.items.length - 1),
      }
    }

    if (action.type === 'SELECT_HIGHLIGHTED') {
      ctx.select(nav.highlightedIndex)
      return nav
    }

    return nav
  },
}
