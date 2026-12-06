import { appPing } from '@modular/ipc-contract'
import { ipcMain } from 'electron'

export function registerAppPingHandler(): void {
  ipcMain.handle(appPing.channel, async (_event, raw) => {
    const { message } = appPing.request.parse(raw)
    const response = appPing.response.parse({
      echo: message,
      at: new Date().toISOString(),
    })
    return response
  })
}