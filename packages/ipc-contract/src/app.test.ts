import { describe, expect, it } from 'vitest'
import { appPing } from './app.js'

describe('app:ping', () => {
  it('accepts valid payload', () => {
    const req = appPing.request.parse({ message: 'hello' })
    expect(req.message).toBe('hello')
  })

  it('rejects empty message', () => {
    expect(() => appPing.request.parse({ message: '' })).toThrow()
  })

  it('rejects non-string message', () => {
    expect(() => appPing.request.parse({ message: 1 })).toThrow()
  })
})