import { DrawerShell, type SideDrawerItem } from 'even-toolkit/web'

const mainItems: SideDrawerItem[] = [
  { id: '/', label: 'Today', section: '__APP_NAME__' },
  { id: '/queue', label: 'Queue', section: '__APP_NAME__' },
]

const bottomItems: SideDrawerItem[] = [
  { id: '/settings', label: 'Settings', section: 'System' },
]

function getPageTitle(pathname: string): string {
  if (pathname === '/queue') return 'Queue'
  if (pathname === '/settings') return 'Settings'
  return 'Today'
}

export function Shell() {
  return (
    <div className="mx-auto h-dvh max-w-[430px] bg-bg">
      <DrawerShell
        title="__APP_NAME__"
        items={mainItems}
        bottomItems={bottomItems}
        getPageTitle={getPageTitle}
        deriveActiveId={(pathname) => (pathname === '/settings' ? '/settings' : pathname === '/queue' ? '/queue' : '/')}
      />
    </div>
  )
}
