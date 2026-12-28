import fs from 'node:fs/promises'
import { buildWeeklyEntry, previousCompletedWeek, weekBounds } from './weekly-core.mjs'

const weekStart = process.env.WEEK_START || previousCompletedWeek()
const { start, end } = weekBounds(weekStart)
if (end > new Date()) throw Error('The selected week has not finished.')
const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN
if (!token) throw Error('GH_TOKEN is required to read merged pull requests.')

async function mergedPullRequests(repo) {
  const results = []
  for (let page = 1; page <= 20; page++) {
    const response = await fetch(`https://api.github.com/repos/opensteadhq/${repo}/pulls?state=closed&sort=updated&direction=desc&per_page=100&page=${page}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
    })
    if (!response.ok) throw Error(`${repo}: GitHub API returned ${response.status}`)
    const prs = await response.json()
    results.push(...prs.filter((pr) => pr.merged_at && new Date(pr.merged_at) >= start && new Date(pr.merged_at) < end).map((pr) => ({ ...pr, repo })))
    if (prs.length < 100 || new Date(prs.at(-1).updated_at) < start) return results
  }
  throw Error(`${repo}: more than 20 pages of recently updated PRs; refusing an incomplete draft.`)
}

const pullRequests = (await Promise.all(['openstead-platform', 'openstead-landing'].map(mergedPullRequests))).flat()
const publicationDate = new Date().toISOString().slice(0, 10)
const result = buildWeeklyEntry({ weekStart, publicationDate, pullRequests })
try {
  await fs.access(result.filename)
  throw Error(`${result.filename} already exists; refusing to overwrite a reviewed entry.`)
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}
await fs.writeFile(result.filename, result.markdown)
const reviewLines = result.needsReview.map(({ pr, reason }) => `- [${pr.repo}#${pr.number}](${pr.html_url}): ${reason}`)
await fs.writeFile('.weekly-pr-body.md', [
  `Draft roundup for ${result.coverage}.`, '',
  `Included release notes: ${result.included.length}. PRs needing review: ${result.needsReview.length}.`, '',
  'Before merging:',
  '- [ ] Verify each item actually shipped and describes the customer outcome accurately.',
  '- [ ] Review the omitted PRs below for customer-facing changes.',
  '- [ ] Set `public: true` and change `publish_date` to the actual publication date.',
  '- [ ] Check links, product labels, wording, and availability qualifications.', '',
  'PRs without usable release notes:',
  ...(reviewLines.length ? reviewLines : ['- None.']), '',
].join('\n'))
if (process.env.GITHUB_OUTPUT)
  await fs.appendFile(process.env.GITHUB_OUTPUT, `week_start=${weekStart}\nentry=${result.filename}\n`)
console.log(`Generated ${result.filename}: ${result.included.length} notes, ${result.needsReview.length} to review.`)
