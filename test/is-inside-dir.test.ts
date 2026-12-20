import { describe, expect, it } from 'vitest'
import { isInsideDir } from '../src/utils'

describe('isInsideDir', () => {
  it('matches the directory itself and anything under it', () => {
    expect(isInsideDir('/app/src/layouts', '/app/src/layouts')).toBe(true)
    expect(isInsideDir('/app/src/layouts/default.vue', '/app/src/layouts')).toBe(true)
    expect(isInsideDir('/app/src/layouts/sub/a.vue', '/app/src/layouts')).toBe(true)
  })

  it('does not match a sibling that shares the prefix', () => {
    expect(isInsideDir('/app/src/layouts-old/default.vue', '/app/src/layouts')).toBe(false)
    expect(isInsideDir('/app/src/layoutsX', '/app/src/layouts')).toBe(false)
  })

  it('accepts a directory given with a trailing slash', () => {
    expect(isInsideDir('/app/src/layouts/default.vue', '/app/src/layouts/')).toBe(true)
    expect(isInsideDir('/app/src/layouts-old/default.vue', '/app/src/layouts/')).toBe(false)
  })
})
