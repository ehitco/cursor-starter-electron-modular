import { appPing } from '@modular/ipc-contract'
import { contextBridge, ipcRenderer } from 'electron'

const api = {
  ping(message: string) {
    return ipcRenderer.invoke(appPing.channel, { message })
  },
}

contextBridge.exposeInMainWorld('api', api)

export type DesktopApi = typeof api