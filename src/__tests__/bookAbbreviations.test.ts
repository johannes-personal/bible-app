import { describe, expect, it } from 'vitest'
import { bookAbbreviation } from '../bookAbbreviations'

describe('bookAbbreviation', () => {
  it('shortens the longer English book names', () => {
    expect(bookAbbreviation('1TH', true)).toBe('1 Thess')
    expect(bookAbbreviation('SNG', true)).toBe('Song')
    expect(bookAbbreviation('PSA', true)).toBe('Ps')
  })

  it('leaves short names, and other languages, alone', () => {
    expect(bookAbbreviation('JHN', true)).toBeNull()
    expect(bookAbbreviation('1TH', false)).toBeNull()
  })
})
