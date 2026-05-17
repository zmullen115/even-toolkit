import { useMemo, useState } from 'react'
import { AppShell, Badge, Button, Card, ListItem, NavHeader, Progress, ScreenHeader } from 'even-toolkit/web'
import { AppGlasses } from './glass/AppGlasses'

const actions = ['Review queue', 'Pick next task', 'Run check']

export function App() {
  const [selected, setSelected] = useState(0)
  const selectedAction = actions[selected] ?? actions[0]
  const percent = useMemo(() => ((selected + 1) / actions.length) * 100, [selected])

  return (
    <AppShell header={<NavHeader title="__APP_NAME__" />}>
      <main className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col gap-3 px-3 pb-8 pt-4">
        <ScreenHeader title="Today" subtitle={selectedAction} />

        <Card className="space-y-3 p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[15px] text-text">Current loop</span>
            <Badge variant="accent">{selected + 1}/{actions.length}</Badge>
          </div>
          <Progress value={percent} />
        </Card>

        <Card>
          {actions.map((action, index) => (
            <ListItem
              key={action}
              title={action}
              subtitle={index === selected ? 'Active on glasses' : 'Available'}
              trailing={index === selected ? <Badge variant="positive">Live</Badge> : undefined}
              onPress={() => setSelected(index)}
            />
          ))}
        </Card>

        <div className="flex gap-2">
          <Button
            className="flex-1"
            variant="secondary"
            onClick={() => setSelected((value) => (value + actions.length - 1) % actions.length)}
          >
            Prev
          </Button>
          <Button
            className="flex-1"
            onClick={() => setSelected((value) => (value + 1) % actions.length)}
          >
            Next
          </Button>
        </div>
      </main>
      <AppGlasses appName="__APP_NAME__" actions={actions} selected={selected} onSelect={setSelected} />
    </AppShell>
  )
}
