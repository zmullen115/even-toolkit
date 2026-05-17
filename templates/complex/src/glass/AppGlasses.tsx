import { useCallback, useMemo, useRef } from 'react'
import { useLocation } from 'react-router'
import { useGlasses } from 'even-toolkit/useGlasses'
import { createScreenMapper } from 'even-toolkit/glass-router'
import { toDisplayData, onGlassAction, type AppActions, type AppSnapshot } from './selectors'
import { useAppState } from '../contexts/AppContext'

const deriveScreen = createScreenMapper([{ pattern: '/', screen: 'home' }], 'home')

export function AppGlasses() {
  const { items, selectedIndex, focusMinutes, quietMode, selectIndex } = useAppState()
  const location = useLocation()
  const screen = deriveScreen(location.pathname)

  const snapshotRef = useMemo(() => ({ current: null as AppSnapshot | null }), [])
  snapshotRef.current = {
    appName: '__APP_NAME__',
    items,
    selected: selectedIndex,
    focusMinutes,
    quietMode,
  }

  const getSnapshot = useCallback(() => snapshotRef.current!, [snapshotRef])

  const ctxRef = useRef<AppActions>({ select: selectIndex })
  ctxRef.current = { select: selectIndex }

  const handleGlassAction = useCallback(
    (action: Parameters<typeof onGlassAction>[0], nav: Parameters<typeof onGlassAction>[1], snapshot: AppSnapshot) =>
      onGlassAction(action, nav, snapshot, ctxRef.current),
    [],
  )

  useGlasses({
    getSnapshot,
    toDisplayData,
    onGlassAction: handleGlassAction,
    deriveScreen,
    appName: '__APP_NAME__',
    getPageMode: (name) => (name === 'home' ? 'home' : 'text'),
    shutdownOnHomeBack: screen === 'home',
  })

  return null
}
