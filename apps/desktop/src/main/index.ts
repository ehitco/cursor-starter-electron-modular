import { app, BrowserWindow } from 'electron'
import { createMainWindow } from '@main/core/create-window.js'
import { registerIpcHandlers } from '@main/core/register-ipc.js'

app.whenReady().then(() => {
  registerIpcHandlers()
  createMainWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})