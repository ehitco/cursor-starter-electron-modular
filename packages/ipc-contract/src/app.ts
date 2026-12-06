import { z } from 'zod'
import { defineChannel } from './define-channel.js'

/** 示例 channel：验证 IPC 全链路，新 feature 按此模式在独立文件中声明 */
export const appPing = defineChannel({
  channel: 'app:ping' as const,
  request: z.object({
    message: z.string().min(1).max(500),
  }),
  response: z.object({
    echo: z.string(),
    at: z.string().datetime(),
  }),
})

export type AppPingRequest = z.infer<typeof appPing.request>
export type AppPingResponse = z.infer<typeof appPing.response>