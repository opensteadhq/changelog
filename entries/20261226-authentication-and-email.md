---
title: "Updated sign-in and Openstead authentication emails"
change_type: improvement
affected_products: ["auth", "studio", "security"]
public: true
publish_date: "2026-12-26"
---

## Summary

Sign in with GitHub or Google, use organization SSO where configured, and receive authentication emails with Openstead branding.

## Body

### Platform sign-in

GitHub and Google sign-in are configured for the production account service. We also enabled Zoho Directory SSO for assigned users in the configured organization. This is an organization-managed connection; access depends on your administrator assigning you to the application.

For enterprise SSO enquiries, the sign-in page now links to [Openstead’s enterprise form](https://forms.openstead.tech/enterprise).

### Authentication emails

Openstead account emails now use our branding and updated templates. Customer project authentication email delivery is also connected to our email delivery service, supporting the authentication flows your application uses.

### Verification fixes

We corrected production CAPTCHA configuration and billing verification so validation uses the configured site key.
