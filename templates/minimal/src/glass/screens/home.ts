import type { GlassAction, GlassNavState } from 'even-toolkit/types'
import type { GlassScreen } from 'even-toolkit/glass-screen-router'
import { buildScrollableList } from 'even-toolkit/glass-display-builders'
import { moveHighlight } from 'even-toolkit/glass-nav'
import { glassHeader, line } from 'even-toolkit/types'
import type { AppActions, AppSnapshot } from '../shared'

export const homeScreen: GlassScreen<AppSnapshot, AppActions> = {
  display(snapshot, nav) {
    return {
      lines: [
        ...glassHeader(snapshot.appName),
        line('Tap selects. Swipe moves.', 'meta'),
        ...buildScrollableList({
          items: snapshot.actions,
          highlightedIndex: nav.highlightedIndex,
          maxVisible: 5,
          formatter: (item) => item,
        }),
      ],
    }
  },

  action(action: GlassAction, nav: GlassNavState, snapshot, ctx) {
    if (action.type === 'HIGHLIGHT_MOVE') {
      return {
        ...nav,
        highlightedIndex: moveHighlight(nav.highlightedIndex, action.direction, snapshot.actions.length - 1),
      }
    }

    if (action.type === 'SELECT_HIGHLIGHTED') {
      ctx.select(nav.highlightedIndex)
      return nav
    }

    return nav
  },
}
