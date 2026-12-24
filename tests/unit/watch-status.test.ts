import { describe, expect, it } from 'vitest'
import { watchStatus, type WatchItem } from '../../app/data/research-watch'

function item(overrides: Partial<WatchItem>): WatchItem {
  return {
    slug: 'test', title: 'Test', summary: 'Test', category: 'Banking',
    checkedAt: '2026-10-27', eventDate: '2026-10-31', dateLabel: 'Offer ends · inclusive',
    source: 'https://example.com', sourceLabel: 'Test', sourceLocation: 'Test',
    audience: 'Test', facts: [], actions: [], limits: 'Test',
    ...overrides,
  }
}

const christmas = new Date('2026-12-25T06:30:00.000Z') // 12:00 IST

describe('watchStatus expiry derivation', () => {
  it('labels an expired limited-time offer as deadline passed', () => {
    expect(watchStatus(item({ statusLabel: 'Limited-time offer' }), christmas)).toBe('Deadline passed')
  })

  it('keeps a still-open limited-time offer current', () => {
    expect(watchStatus(item({ statusLabel: 'Limited-time offer', eventDate: '2027-01-31' }), christmas)).toBe('Limited-time offer')
  })

  it('labels an ended campaign as deadline passed', () => {
    expect(watchStatus(item({ statusLabel: 'Campaign underway', eventDate: '2026-11-30', dateLabel: 'Campaign ends' }), christmas)).toBe('Deadline passed')
  })

  it('labels a closed NFO without a status label as deadline passed', () => {
    expect(watchStatus(item({ eventDate: '2026-12-22', dateLabel: 'NFO closes' }), christmas)).toBe('Deadline passed')
  })

  it('does not call a past event date upcoming', () => {
    expect(watchStatus(item({ checkedAt: '2026-11-17', eventDate: '2026-11-18', dateLabel: 'Premature redemption date' }), christmas)).toBe('Event date reached since check')
  })

  it('keeps a genuinely future change upcoming at check', () => {
    expect(watchStatus(item({ checkedAt: '2026-12-08', eventDate: '2027-01-07', dateLabel: 'Change takes effect' }), christmas)).toBe('Upcoming at check')
  })
})
