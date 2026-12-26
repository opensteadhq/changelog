---
title: "Private object storage for customer projects"
change_type: new-feature
affected_products: ["storage", "platform"]
public: true
publish_date: "2026-12-26"
---

## Summary

Customer project Storage is connected to private object storage, with checks for upload, download, and deletion.

## Body

Customer project files now use private object storage behind the Storage service. Your application continues to use the project’s Storage API and access controls to work with its files.

We verified the upload, download, and deletion flow end to end, including checking that downloaded contents match the uploaded file.

We also added size quota checks to managed Storage writes, helping enforce the storage allowance for your plan.
