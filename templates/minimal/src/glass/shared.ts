import type { NavigateFunction } from 'react-router'

export interface AppSnapshot {
  appName: string
  actions: string[]
  selected: number
}

export interface AppActions {
  navigate: NavigateFunction
  select: (index: number) => void
}
