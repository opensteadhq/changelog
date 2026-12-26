---
title: "Follow Openstead service health on our status page"
change_type: new-feature
affected_products: ["observability", "platform", "database", "auth", "storage", "realtime", "edge functions"]
public: true
publish_date: "2026-12-26"
---

## Summary

Our status page now includes checks for Postgres, connection pooling, Data APIs, project Auth, Storage, Realtime, and Functions.

## Body

Visit [status.openstead.tech](https://status.openstead.tech) for Openstead service health and incident updates.

Alongside the website, dashboard, account service, management API, and project runtime, the page now includes:

- Postgres and connection pooling
- Data APIs
- Project Auth
- Storage / S3
- Realtime
- Functions

These checks exercise an isolated reference workload in US East (N. Virginia): database queries, API reads, a synthetic sign-in, file upload and download, a WebSocket broadcast, and a function invocation.

The checks run regularly, and failed checks can create status incidents that resolve when the service recovers. They indicate the health of the reference workload and shared service environment; they do not check every customer project individually.
