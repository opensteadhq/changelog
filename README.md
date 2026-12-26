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

Publish weekly or monthly roundups, grouped by user-facing areas. Use monthly roundups when changes form one coherent release period; use weekly roundups when the volume warrants it. Review both the landing and platform commit histories, summarize user outcomes, and qualify previews and configuration-dependent capabilities. Do not turn every commit into a separate public entry.
