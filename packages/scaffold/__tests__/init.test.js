import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { initCommand } from '../src/commands/init.js'

vi.mock('execa', () => ({
  execa: vi.fn(async () => ({ exited: true })),
}))

let dir
let log

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'scaffold-init-'))
  log = vi.spyOn(console, 'log').mockImplementation(() => {})
})

afterEach(() => {
  log.mockRestore()
  rmSync(dir, { recursive: true, force: true })
})

function output() {
  return log.mock.calls.flat().join('\n')
}

describe('initCommand()', () => {
  it('prints the preset flow without throwing on picocolors helpers', async () => {
    await expect(initCommand(dir, { preset: 'basic', name: 'demo-app', interactive: false }))
      .resolves
      .toBeUndefined()

    const text = output()
    expect(text).toContain('Initializing with preset:')
    expect(text).toContain('package.json')
    expect(text).not.toContain('undefined')

    const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf-8'))
    expect(pkg.name).toBe('demo-app')
  })

  it('prints the unknown-preset branch (red/dim helpers) without throwing', async () => {
    await expect(initCommand(dir, { preset: 'does-not-exist', name: 'demo', interactive: false }))
      .rejects
      .toThrow('Unknown preset: does-not-exist')

    const text = output()
    expect(text).toContain('Unknown preset: does-not-exist')
    expect(text).toContain('Available:')
    expect(text).not.toContain('undefined')
  })
})
