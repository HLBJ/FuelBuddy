/**
 * Official sources for the government information FuelBuddy shows. Google Play's
 * Misleading Claims policy requires these, plus a "not a government app" disclaimer,
 * in the store description and the app. Keep the two in step (docs/store-listing.md).
 */
export const GOVERNMENT_DISCLAIMER =
  'FuelBuddy is an independent app. It is not affiliated with, endorsed by or acting for the South African government, ' +
  'the Department of Mineral and Petroleum Resources (DMPR), SANRAL or SARS, or any other government entity.'

export const officialSources = Object.freeze([
  {
    key: 'fuelPrices',
    topic: 'Fuel prices',
    publisher: 'Department of Mineral and Petroleum Resources (DMPR)',
    url: 'https://www.dmpr.gov.za/Branches/Petroleum-Resources/Fuel-Prices',
    note: 'Monthly petrol and diesel prices. Inland = Gauteng, coastal = zone 1A. Prices in your town may differ by a few cents.',
  },
  {
    key: 'tollTariffs',
    topic: 'Toll fees',
    publisher: 'South African National Roads Agency (SANRAL)',
    url: 'https://www.nra.co.za/publications/sanral-announces-toll-tariff-adjustment-effective-1-march-2026',
    note: 'Toll tariffs per plaza and vehicle class, as published in the Government Gazette. E-tag discounts are not included.',
  },
  {
    key: 'sarsLogbook',
    topic: 'Travel logbook',
    publisher: 'South African Revenue Service (SARS)',
    url: 'https://www.sars.gov.za/types-of-tax/personal-income-tax/travel-e-log-book/',
    note: 'What a travel logbook must contain. Keep your tax records according to SARS’s own requirements.',
  },
])
