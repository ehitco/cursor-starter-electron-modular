import type { z } from 'zod'

export type IpcChannel<
  TChannel extends string,
  TRequest extends z.ZodType,
  TResponse extends z.ZodType,
> = {
  readonly channel: TChannel
  readonly request: TRequest
  readonly response: TResponse
}

export function defineChannel<
  TChannel extends string,
  TRequest extends z.ZodType,
  TResponse extends z.ZodType,
>(def: IpcChannel<TChannel, TRequest, TResponse>) {
  return def
}