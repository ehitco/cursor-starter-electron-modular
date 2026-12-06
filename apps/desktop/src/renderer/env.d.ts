import type { AppPingResponse } from '@modular/ipc-contract'

declare global {
  interface Window {
    api: {
      ping: (message: string) => Promise<AppPingResponse>
    }
  }
}

export {}