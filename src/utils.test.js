import { describe, it, expect } from 'vitest'
import { getTotal } from './utils'

describe('getTotal', () => {
  it('adds up item prices', () => {
    expect(getTotal([{ price: 10 }, { price: 5 }])).toBe(15)
  })
  it('returns 0 for an empty cart', () => {
    expect(getTotal([])).toBe(0)
  })
})