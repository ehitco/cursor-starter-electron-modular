import { BrowserRouter } from 'react-router-dom'
import { AppShell } from '@renderer/app/layout/AppShell'
import { appRoutes } from '@renderer/app/routes'

export function App() {
  return (
    <BrowserRouter>
      <AppShell routes={appRoutes} />
    </BrowserRouter>
  )
}