import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export interface WorkItem {
  id: string
  title: string
  detail: string
  status: 'ready' | 'active' | 'blocked'
}

interface AppState {
  items: WorkItem[]
  selectedIndex: number
  focusMinutes: number
  quietMode: boolean
  selectedItem: WorkItem
  selectIndex: (index: number) => void
  setFocusMinutes: (minutes: number) => void
  setQuietMode: (enabled: boolean) => void
}

const AppContext = createContext<AppState | null>(null)

const initialItems: WorkItem[] = [
  {
    id: 'queue',
    title: 'Review queue',
    detail: 'Triage the next operational issue.',
    status: 'active',
  },
  {
    id: 'ship',
    title: 'Ship slice',
    detail: 'Finish the smallest useful change.',
    status: 'ready',
  },
  {
    id: 'verify',
    title: 'Run check',
    detail: 'Build, package, and note evidence.',
    status: 'ready',
  },
]

function normalizeIndex(index: number, length: number): number {
  if (length <= 0) return 0
  return ((index % length) + length) % length
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [items] = useState(initialItems)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [focusMinutes, setFocusMinutes] = useState(25)
  const [quietMode, setQuietMode] = useState(true)

  const value = useMemo<AppState>(() => {
    const normalized = normalizeIndex(selectedIndex, items.length)
    return {
      items,
      selectedIndex: normalized,
      focusMinutes,
      quietMode,
      selectedItem: items[normalized] ?? items[0],
      selectIndex: (index) => setSelectedIndex(normalizeIndex(index, items.length)),
      setFocusMinutes,
      setQuietMode,
    }
  }, [focusMinutes, items, quietMode, selectedIndex])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppState() {
  const value = useContext(AppContext)
  if (!value) throw new Error('useAppState must be used inside AppProvider')
  return value
}
