import { Badge, Card, ListItem, ScreenHeader, useDrawerHeader } from 'even-toolkit/web'
import { useAppState } from '../contexts/AppContext'

export function QueueScreen() {
  const { items, selectedIndex, selectIndex } = useAppState()

  useDrawerHeader({
    below: (
      <div className="border-b border-border-light px-3 pb-3 text-[13px] text-text-dim">
        {items.length} items
      </div>
    ),
  })

  return (
    <main className="space-y-3 px-3 pb-8 pt-4">
      <ScreenHeader title="Queue" subtitle="Synced to glasses navigation" />

      <Card>
        {items.map((item, index) => (
          <ListItem
            key={item.id}
            title={item.title}
            subtitle={item.detail}
            trailing={
              <Badge variant={index === selectedIndex ? 'positive' : item.status === 'blocked' ? 'negative' : 'neutral'}>
                {index === selectedIndex ? 'Live' : item.status}
              </Badge>
            }
            onPress={() => selectIndex(index)}
          />
        ))}
      </Card>
    </main>
  )
}
