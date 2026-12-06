import { registerAppPingHandler } from './ping.js'

export function registerAppModuleHandlers(): void {
  registerAppPingHandler()
}