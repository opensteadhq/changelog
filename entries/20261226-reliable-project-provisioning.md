---
title: "More reliable project creation and connections"
change_type: bug-fix
affected_products: ["platform", "database", "data apis", "realtime"]
public: true
publish_date: "2026-12-26"
---

## Summary

We have improved project provisioning and recovery so new projects start more reliably and connections recover after service restarts.

## Body

### More reliable project startup

We fixed database initialization and Realtime publication ownership issues that could prevent a newly created project from starting correctly.

### Connections recover after service restarts

The platform now refreshes runtime endpoints after unexpected container restarts. This helps prevent project services from continuing to use an outdated endpoint.

### Clearer dashboard behavior

We added guards around optional services and unavailable billing data to prevent those conditions from crashing dashboard pages. Organization GitHub connections now take you to project selection.
