import { Card, ListItem, ScreenHeader, SettingsGroup, Slider, Toggle } from 'even-toolkit/web'
import { useAppState } from '../contexts/AppContext'

export function SettingsScreen() {
  const { focusMinutes, quietMode, setFocusMinutes, setQuietMode } = useAppState()

  return (
    <main className="space-y-3 px-3 pb-8 pt-4">
      <ScreenHeader title="Settings" subtitle="Local app controls" />

      <SettingsGroup label="Session">
        <Card>
          <ListItem
            title="Focus length"
            subtitle={`${focusMinutes} minutes`}
          />
          <div className="px-4 pb-4">
            <Slider
              min={5}
              max={60}
              step={5}
              value={focusMinutes}
              onChange={setFocusMinutes}
            />
          </div>
        </Card>
      </SettingsGroup>

      <SettingsGroup label="Glasses">
        <Card>
          <ListItem
            title="Quiet mode"
            subtitle="Reduce companion screen noise"
            trailing={<Toggle checked={quietMode} onChange={setQuietMode} />}
          />
        </Card>
      </SettingsGroup>
    </main>
  )
}
