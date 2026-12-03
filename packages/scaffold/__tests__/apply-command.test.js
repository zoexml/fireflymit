import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execa } from 'execa'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { applyCommand } from '../src/commands/apply.js'
import { splash } from '../src/splash.js'

vi.mock('execa', () => ({
  execa: vi.fn(async () => ({ exited: true })),
}))

let dir
let log

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'scaffold-apply-command-'))
  log = vi.spyOn(console, 'log').mockImplementation(() => {})
})

afterEach(() => {
  log.mockRestore()
  rmSync(dir, { recursive: true, force: true })
})

// picocolors 在 CI 环境会启用颜色，断言前去掉 ANSI 码
// eslint-disable-next-line no-control-regex -- ANSI 转义序列必然包含控制字符
const stripAnsi = text => text.replace(/\u001B\[[0-9;]*m/g, '')

function output() {
  return stripAnsi(log.mock.calls.flat().join('\n'))
}

describe('applyCommand()', () => {
  it('prints the success summary without throwing on picocolors helpers', async () => {
    await expect(applyCommand(dir, { configs: ['eslint'], interactive: false }))
      .resolves
      .toBeUndefined()

    const text = output()
    expect(text).toContain('✓ ESLint')
    expect(text).toContain('Applied 1 config(s)')
    expect(text).not.toContain('undefined')
    expect(existsSync(join(dir, 'eslint.config.js'))).toBe(true)
    expect(execa).toHaveBeenCalledWith('pnpm', ['install'], expect.objectContaining({ cwd: dir }))
  })

  it('prints the failure summary (bgYellow branch) without throwing', async () => {
    await expect(applyCommand(dir, { configs: ['git-hooks'], interactive: false }))
      .resolves
      .toBeUndefined()

    const text = output()
    expect(text).toContain('package.json required for git-hooks config')
    expect(text).toContain('Applied 0, failed 1')
    expect(text).not.toContain('undefined')
  })

  it('prints the unknown-config branch without throwing', async () => {
    await expect(applyCommand(dir, { configs: ['does-not-exist'], interactive: false }))
      .rejects
      .toThrow('Unknown configs: does-not-exist')

    const text = output()
    expect(text).toContain('Unknown configs: does-not-exist')
    expect(text).toContain('Available:')
    expect(text).not.toContain('undefined')
  })
})

describe('splash()', () => {
  it('renders the banner without throwing on picocolors helpers', () => {
    expect(() => splash()).not.toThrow()

    const text = output()
    expect(text).toContain('███╗')
    expect(text).toContain('One-command project engineering setup')
    expect(text).not.toContain('undefined')
  })
})
