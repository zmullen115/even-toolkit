import { Badge, Button, Card, Progress, ScreenHeader, StatGrid, StatusProgress, TimerRing } from 'even-toolkit/web'
import { useAppState } from '../contexts/AppContext'

export function HomeScreen() {
  const { selectedItem, selectedIndex, items, focusMinutes, quietMode, selectIndex } = useAppState()
  const progress = ((selectedIndex + 1) / items.length) * 100

  return (
    <main className="space-y-3 px-3 pb-8 pt-4">
      <ScreenHeader title="Today" subtitle={selectedItem.title} />

      <Card className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[15px] text-text">Active item</p>
          <Badge variant={selectedItem.status === 'blocked' ? 'negative' : 'positive'}>
            {selectedItem.status}
          </Badge>
        </div>
        <p className="text-[13px] text-text-dim">{selectedItem.detail}</p>
        <Progress value={progress} />
      </Card>

      <Card className="space-y-3 p-4">
        <p className="text-[15px] text-text">Session</p>
        <div className="flex items-center justify-center py-2">
          <TimerRing remaining={focusMinutes * 60} total={focusMinutes * 60} size={132} strokeWidth={6} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="secondary" onClick={() => selectIndex(selectedIndex - 1)}>Prev</Button>
          <Button onClick={() => selectIndex(selectedIndex + 1)}>Next</Button>
        </div>
      </Card>

      <Card className="space-y-3 p-4">
        <p className="text-[15px] text-text">Readiness</p>
        <StatusProgress
          steps={[
            { label: 'Pick', status: 'complete' },
            { label: 'Build', status: selectedIndex > 0 ? 'complete' : 'in-progress' },
            { label: 'Check', status: selectedIndex > 1 ? 'complete' : 'waiting' },
          ]}
        />
      </Card>

      <Card className="p-4">
        <StatGrid
          columns={3}
          stats={[
            { label: 'Items', value: String(items.length) },
            { label: 'Focus', value: `${focusMinutes}m` },
            { label: 'Quiet', value: quietMode ? 'On' : 'Off' },
          ]}
        />
      </Card>
    </main>
  )
}
