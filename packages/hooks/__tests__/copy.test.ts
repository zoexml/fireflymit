import { afterEach, describe, expect, it, vi } from 'vitest'
import { vCopy } from '../src/directives/copy'

type CopyHandler = () => Promise<boolean>

function mountCopy(value: unknown) {
  const el = {
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }
  vCopy.mounted!(el as never, { value } as never)
  return (el as unknown as { __copyHandler: CopyHandler }).__copyHandler
}

function stubDocument(execCommand: (command: string) => boolean) {
  const textarea = {
    value: '',
    style: {} as Record<string, string>,
    setAttribute: vi.fn(),
    select: vi.fn(),
    remove: vi.fn(),
  }
  const appendChild = vi.fn()
  vi.stubGlobal('document', {
    createElement: vi.fn(() => textarea),
    body: { appendChild },
    execCommand: vi.fn(execCommand),
  })
  return { textarea, appendChild }
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('vCopy', () => {
  it.each([
    [0, '0'],
    ['', ''],
    [false, 'false'],
  ])('copies falsy-but-valid value %o', async (value, expected) => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })

    const handler = mountCopy(value)

    await expect(handler()).resolves.toBe(true)
    expect(writeText).toHaveBeenCalledWith(expected)
  })

  it.each([null, undefined])('skips %o without touching the clipboard', async (value) => {
    const writeText = vi.fn()
    vi.stubGlobal('navigator', { clipboard: { writeText } })

    await expect(mountCopy(value)()).resolves.toBe(false)
    expect(writeText).not.toHaveBeenCalled()
  })

  it('falls back to execCommand when the Clipboard API is unavailable', async () => {
    vi.stubGlobal('navigator', {})
    const { textarea, appendChild } = stubDocument(() => true)

    await expect(mountCopy('hello')()).resolves.toBe(true)

    expect(appendChild).toHaveBeenCalledWith(textarea)
    expect(textarea.setAttribute).toHaveBeenCalledWith('readonly', '')
    expect(textarea.value).toBe('hello')
    expect(textarea.select).toHaveBeenCalled()
    expect(document.execCommand).toHaveBeenCalledWith('copy')
    expect(textarea.remove).toHaveBeenCalled()
  })

  it('falls back when clipboard.writeText rejects', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockRejectedValue(new Error('denied')) } })
    const { textarea } = stubDocument(() => true)

    await expect(mountCopy('fallback')()).resolves.toBe(true)
    expect(textarea.value).toBe('fallback')
  })

  it('resolves false instead of throwing when every path fails', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockRejectedValue(new Error('denied')) } })
    stubDocument(() => false)

    await expect(mountCopy('nope')()).resolves.toBe(false)
  })

  it('resolves false when no copy mechanism exists at all', async () => {
    vi.stubGlobal('navigator', {})
    vi.stubGlobal('document', undefined)

    await expect(mountCopy('nope')()).resolves.toBe(false)
  })
})
