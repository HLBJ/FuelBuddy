import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { GOVERNMENT_DISCLAIMER, officialSources } from '../src/config/sources.js'

// Google Play's Misleading Claims policy: government information needs official sources and a
// "not a government app" disclaimer, in the app and in the store description.
describe('official sources', () => {
  it('links every source to an official government site over https', () => {
    expect(officialSources.map((s) => s.key)).toEqual(['fuelPrices', 'tollTariffs', 'sarsLogbook'])
    for (const s of officialSources) expect(new URL(s.url).hostname).toMatch(/(\.gov\.za|nra\.co\.za)$/)
    for (const s of officialSources) expect(s.url.startsWith('https://')).toBe(true)
    expect(GOVERNMENT_DISCLAIMER).toMatch(/not affiliated with/)
  })

  it('keeps the store description in step with the app', () => {
    const listing = readFileSync('store/play/listing-text.txt', 'utf8')
    expect(listing).toMatch(/DISCLAIMER: FuelBuddy is an independent app and does not represent any government entity/)
    for (const s of officialSources) expect(listing).toContain(s.url)
  })
})
