import { Navigate, Route, Routes } from 'react-router'
import { AppGlasses } from './glass/AppGlasses'
import { AppProvider } from './contexts/AppContext'
import { Shell } from './layouts/Shell'
import { HomeScreen } from './screens/HomeScreen'
import { QueueScreen } from './screens/QueueScreen'
import { SettingsScreen } from './screens/SettingsScreen'

export function App() {
  return (
    <AppProvider>
      <Routes>
        <Route element={<Shell />}>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/queue" element={<QueueScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      <AppGlasses />
    </AppProvider>
  )
}
