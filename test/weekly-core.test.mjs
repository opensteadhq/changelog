import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buildWeeklyEntry, parseReleaseNote, previousCompletedWeek, weekBounds } from '../scripts/weekly-core.mjs'

const body = (area, type, note) => `<!-- openstead-changelog:start -->\nArea: ${area}\nType: ${type}\nNote: ${note}\n<!-- openstead-changelog:end -->`
const pr = (number, merged_at, note) => ({ number, merged_at, body: note, html_url: `https://github.com/opensteadhq/openstead-platform/pull/${number}`, repo: 'openstead-platform' })

test('selects the previous completed Monday–Sunday week in UTC', () => {
  assert.equal(previousCompletedWeek(new Date('2026-12-28T08:00:00Z')), '2026-12-21')
  assert.equal(previousCompletedWeek(new Date('2026-12-30T08:00:00Z')), '2026-12-21')
  assert.equal(weekBounds('2026-12-21').end.toISOString(), '2026-12-28T00:00:00.000Z')
  assert.throws(() => weekBounds('2026-12-22'))
})

test('requires an explicit, usable customer-facing PR note', () => {
  assert.deepEqual(parseReleaseNote(body('dashboard', 'improvement', 'Users can view their usage.')), {
    area: 'dashboard', type: 'improvement', note: 'Users can view their usage.',
  })
  assert.deepEqual(parseReleaseNote(body('dashboard', 'none', '')), { excluded: true })
  assert.equal(parseReleaseNote('No block').reason, 'missing release note block')
  assert.equal(parseReleaseNote(body('dashboard', 'improvement', '[Describe change]')).reason, 'missing customer-facing Note')
})

test('groups only merged PRs from the chosen week and keeps the entry unpublished', () => {
  const result = buildWeeklyEntry({
    weekStart: '2026-12-21', publicationDate: '2026-12-28',
    pullRequests: [
      pr(1, '2026-12-21T00:00:00Z', body('dashboard', 'improvement', 'Users can view their usage.')),
      pr(2, '2026-12-27T23:59:59Z', body('billing', 'bug-fix', 'Credits now appear on invoices.')),
      pr(3, '2026-12-28T00:00:00Z', body('auth', 'new-feature', 'Added a sign-in method.')),
      pr(4, '2026-12-25T00:00:00Z', ''),
      pr(5, '2026-12-25T00:00:00Z', body('website', 'none', '')),
    ],
  })
  assert.equal(result.included.length, 2)
  assert.equal(result.needsReview.length, 1)
  assert.match(result.markdown, /public: false/)
  assert.match(result.markdown, /publish_date: '2026-12-28'/)
  assert.match(result.markdown, /### Dashboard[\s\S]*### Billing/)
  assert.doesNotMatch(result.markdown, /Added a sign-in method/)
})
