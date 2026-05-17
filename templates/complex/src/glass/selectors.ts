import { createGlassScreenRouter } from 'even-toolkit/glass-screen-router'
import { homeScreen } from './screens/home'
import type { AppActions, AppSnapshot } from './shared'

export type { AppSnapshot, AppActions }

export const { toDisplayData, onGlassAction } = createGlassScreenRouter<AppSnapshot, AppActions>(
  {
    home: homeScreen,
  },
  'home',
)
