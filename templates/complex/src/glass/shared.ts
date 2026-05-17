export interface AppSnapshot {
  appName: string
  items: Array<{
    title: string
    detail: string
    status: 'ready' | 'active' | 'blocked'
  }>
  selected: number
  focusMinutes: number
  quietMode: boolean
}

export interface AppActions {
  select: (index: number) => void
}
