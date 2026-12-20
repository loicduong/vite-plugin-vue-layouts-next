import type { ResolvedOptions } from '../src/types'
import { describe, expect, it } from 'vitest'
import { createLayoutFileFilter } from '../src/files'

function filter(options: Partial<ResolvedOptions> = {}) {
  return createLayoutFileFilter({ extensions: ['vue'], exclude: [], ...options } as ResolvedOptions)
}

describe('createLayoutFileFilter', () => {
  it('accepts layout files at any depth', () => {
    const isLayout = filter()
    expect(isLayout('default.vue')).toBe(true)
    expect(isLayout('sub/layoutSub.vue')).toBe(true)
  })

  it('rejects other extensions and honors several extensions', () => {
    expect(filter()('README.md')).toBe(false)
    expect(filter()('default.tsx')).toBe(false)
    const isLayout = filter({ extensions: ['vue', 'tsx'] })
    expect(isLayout('default.tsx')).toBe(true)
    expect(isLayout('README.md')).toBe(false)
  })

  it('rejects the paths getFilesFromPath always ignores', () => {
    const isLayout = filter()
    expect(isLayout('node_modules/pkg/default.vue')).toBe(false)
    expect(isLayout('__tests__/default.vue')).toBe(false)
    expect(isLayout('sub/__mocks__/default.vue')).toBe(false)
    expect(isLayout('.git/default.vue')).toBe(false)
  })

  it('honors exclude, including brace patterns', () => {
    const isLayout = filter({ exclude: ['**/drafts/**', '**/{old,legacy}.vue'] })
    expect(isLayout('drafts/wip.vue')).toBe(false)
    expect(isLayout('old.vue')).toBe(false)
    expect(isLayout('legacy.vue')).toBe(false)
    expect(isLayout('default.vue')).toBe(true)
  })

  it('rejects an empty path', () => {
    expect(filter()('')).toBe(false)
  })
})
