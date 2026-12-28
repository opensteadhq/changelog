const AREAS = {
  website: 'Website and documentation',
  dashboard: 'Dashboard',
  database: 'Database',
  auth: 'Authentication',
  storage: 'Storage',
  realtime: 'Realtime',
  functions: 'Edge Functions',
  compute: 'Compute',
  billing: 'Billing',
  developer: 'Developer workflows',
  reliability: 'Reliability and operations',
}
const TYPES = new Set(['new-feature', 'improvement', 'bug-fix', 'security', 'policy', 'deprecation', 'breaking-change'])

export function previousCompletedWeek(today = new Date()) {
  const date = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()))
  const daysSinceMonday = (date.getUTCDay() + 6) % 7
  date.setUTCDate(date.getUTCDate() - daysSinceMonday - 7)
  return date.toISOString().slice(0, 10)
}

export function weekBounds(weekStart) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(weekStart)) throw Error('Week start must be YYYY-MM-DD.')
  const start = new Date(`${weekStart}T00:00:00Z`)
  if (Number.isNaN(+start) || start.toISOString().slice(0, 10) !== weekStart || start.getUTCDay() !== 1)
    throw Error('Week start must be a valid Monday.')
  const end = new Date(start)
  end.setUTCDate(end.getUTCDate() + 7)
  return { start, end }
}

export function parseReleaseNote(body) {
  const block = body?.match(/<!--\s*openstead-changelog:start\s*-->([\s\S]*?)<!--\s*openstead-changelog:end\s*-->/i)?.[1]
  if (!block) return { reason: 'missing release note block' }
  const fields = Object.fromEntries(
    block.trim().split('\n').map((line) => {
      const match = line.match(/^\s*(Area|Type|Note):\s*(.*?)\s*$/i)
      return match ? [match[1].toLowerCase(), match[2]] : [null, null]
    }).filter(([key]) => key)
  )
  if (fields.type === 'none') return { excluded: true }
  const area = fields.area?.toLowerCase()
  if (!AREAS[area]) return { reason: 'invalid or missing Area' }
  if (!TYPES.has(fields.type)) return { reason: 'invalid or missing Type' }
  const note = fields.note?.trim().replace(/\s+/g, ' ')
  if (!note || /^\[.*\]$/.test(note)) return { reason: 'missing customer-facing Note' }
  return { area, type: fields.type, note }
}

export function buildWeeklyEntry({ weekStart, publicationDate, pullRequests }) {
  const { start, end } = weekBounds(weekStart)
  const included = []
  const needsReview = []
  for (const pr of pullRequests) {
    const merged = new Date(pr.merged_at)
    if (!(merged >= start && merged < end)) continue
    const parsed = parseReleaseNote(pr.body)
    if (parsed.reason) needsReview.push({ pr, reason: parsed.reason })
    else if (!parsed.excluded) included.push({ pr, ...parsed })
  }
  included.sort((a, b) => Object.keys(AREAS).indexOf(a.area) - Object.keys(AREAS).indexOf(b.area) || a.pr.number - b.pr.number)
  const areas = [...new Set(included.map((item) => item.area))]
  const label = start.toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric' })
  const endDate = new Date(end)
  endDate.setUTCDate(endDate.getUTCDate() - 1)
  const coverage = `${start.toISOString().slice(0, 10)} through ${endDate.toISOString().slice(0, 10)}`
  const filename = `entries/${weekStart.replaceAll('-', '')}-week-of-${weekStart}.md`
  const summary = included.length
    ? `${included.length} customer-facing update${included.length === 1 ? '' : 's'} across ${areas.map((area) => AREAS[area]).join(', ')}.`
    : 'No customer-facing updates have been confirmed for this week yet.'
  const sections = areas.map((area) => {
    const items = included.filter((item) => item.area === area)
    return `### ${AREAS[area]}\n\n${items.map(({ note, pr }) => `- ${note} ([#${pr.number}](${pr.html_url}))`).join('\n')}`
  })
  const markdown = [
    '---',
    `title: "Week of ${label}: Openstead updates"`,
    'change_type: improvement',
    `affected_products: [${areas.map((area) => `"${area}"`).join(', ')}]`,
    'public: false',
    `publish_date: '${publicationDate}'`,
    '---', '',
    '## Summary', '', summary, '',
    '## Body', '',
    `This roundup covers changes merged ${coverage}. Confirm each change is available to customers before publishing.`,
    '', ...sections.flatMap((section) => [section, '']),
  ].join('\n')
  return { filename, markdown, included, needsReview, coverage }
}
