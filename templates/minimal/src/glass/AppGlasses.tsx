import { useCallback, useMemo, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useGlasses } from 'even-toolkit/useGlasses'
import { createScreenMapper } from 'even-toolkit/glass-router'
import { toDisplayData, onGlassAction, type AppActions, type AppSnapshot } from './selectors'

const deriveScreen = createScreenMapper([{ pattern: '/', screen: 'home' }], 'home')

interface AppGlassesProps {
  appName: string
  actions: string[]
  selected: number
  onSelect: (index: number) => void
}

export function AppGlasses({ appName, actions, selected, onSelect }: AppGlassesProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const screen = deriveScreen(location.pathname)

  const snapshotRef = useMemo(() => ({ current: null as AppSnapshot | null }), [])
  snapshotRef.current = { appName, actions, selected }

  const getSnapshot = useCallback(() => snapshotRef.current!, [snapshotRef])

  const ctxRef = useRef<AppActions>({ navigate, select: onSelect })
  ctxRef.current = { navigate, select: onSelect }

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
    appName,
    getPageMode: (name) => (name === 'home' ? 'home' : 'text'),
    shutdownOnHomeBack: screen === 'home',
  })

  return null
}
