# Openstead changelog

This repository is the source for updates on openstead.tech/changelog.

Add an `entries/YYYYMMDD-slug.md` file for each update. Only entries with `public: true` and a current or past `publish_date` appear on the site. The file format is:

```md
---
title: Example update
change_type: improvement
affected_products: []
public: false
publish_date: '2026-12-15'
---

## Summary

A short public summary.

## Body

The full public update.
```

Use `public: false` while drafting. Valid `change_type` values are `breaking-change`, `deprecation`, `new-feature`, `improvement`, `bug-fix`, `security`, and `policy`.

## Release cadence

Publish weekly roundups, grouped by user-facing areas. Each period runs Monday through Sunday. Review both the landing and platform commit histories, place each change in the week it shipped, summarize user outcomes, and qualify previews and configuration-dependent capabilities. Use the actual publication date, and state the coverage cutoff when publishing before the week ends. Do not turn every commit into a separate public entry or combine weeks into monthly roundups.

## Automated weekly draft

The `Weekly changelog draft` GitHub Actions workflow runs on Mondays at 09:17 UTC. It reads pull requests merged into `opensteadhq/openstead-platform` and `opensteadhq/openstead-landing` during the previous completed Monday–Sunday week, then pushes an unpublished draft branch and opens a review issue with a comparison link. The GitHub enterprise blocks Actions from creating pull requests, so a reviewer opens the PR from that link. It uses GitHub's built-in token and Node.js; no AI provider or subscription is involved. You can rerun it with a `week_start` date (a Monday in `YYYY-MM-DD` format) using `workflow_dispatch`.

Each source PR should fill the `openstead-changelog` block in its PR template with an area, type, and one customer-facing sentence. Set `Type: none` for internal changes. The generator groups valid notes by area and lists PRs with missing or malformed notes in the draft PR body. It does not infer user impact from commit messages or claim that every merged change has deployed.

The generated entry has `public: false`. Open a PR from the comparison link in the issue. Before merging, review which changes actually shipped, add any omitted updates, set `public: true`, and change `publish_date` to the **actual publication date**. A merged entry left at `public: false` remains unpublished. The workflow will not overwrite an existing entry or a previous review branch.

The workflow requests `contents: write` and `issues: write` for the draft branch and review issue. It does not merge or publish entries.
