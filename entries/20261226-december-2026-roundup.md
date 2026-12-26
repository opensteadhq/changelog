---
title: "December 2026: Openstead platform and website roundup"
change_type: improvement
affected_products: ["platform", "studio", "database", "auth", "data apis", "storage", "realtime", "edge functions", "dev workflows", "observability"]
public: true
publish_date: '2026-12-26'
---

## Summary

Our first monthly roundup brings together Openstead’s website and dashboard work: account and team management, database tools, application services, development workflows, clearer plans, and a more consistent experience across the site.

## Body

December has been about bringing the Openstead experience together—from discovering the platform and reading the documentation to creating a project and working with its data. This roundup covers the changes delivered from December 14 through December 26.

### A website built around Openstead

We introduced the Openstead landing site, product pages, feature catalog, and solution guides. Product links, examples, starter repositories, and dashboard recordings now point to Openstead resources, while feature pages explain availability more clearly.

The website now includes migration guides, security and region information, comparison articles, and a brand asset kit. Documentation is served with Openstead branding, and knowledge-base links take you to the standalone knowledge base.

We also improved the details around getting started:

- Account controls recognize your dashboard session and keep sign-in and account actions accessible on desktop and mobile.
- Enterprise enquiries go to [our enterprise form](https://forms.openstead.tech/enterprise), with accessibility and spam-prevention improvements.
- The footer includes live service status alongside theme controls.
- Changelog updates come from a dedicated publishing repository, with search, product filters, individual update pages, and [RSS subscriptions](https://openstead.tech/changelog-rss.xml).
- Documentation routing, search sitemap links, and theme-aware branding received fixes.

### Accounts, teams, and access controls

We connected the account and organization workflows behind the dashboard. You can manage your account, create organizations, invite teammates, and manage membership with role-based permissions and ownership checks.

Account security work includes recovery flows, multi-factor authentication, session controls, connected sign-in providers, and revocable scoped tokens for supported workflows. We also improved MFA setup feedback and account-panel dismissal behavior.

GitHub and Google sign-in are configured for the production account service. Zoho Directory SSO is enabled for assigned users in the configured organization; access depends on your administrator assigning you to the application. Enterprise SSO enquiries now lead to Openstead’s own form.

Organization workflows also gained audit history, security policy controls, scoped OAuth grants, signed webhooks, and authenticated audit-log delivery integrations.

### Database tools inside the dashboard

We connected the database workspace to project databases, including the table editor, SQL editor, saved queries, schema visualizer, and database object management.

You can work with tables and rows, inspect relationships, and manage supported policies, roles, privileges, triggers, and extensions. We corrected row counts, table preflight queries, composite relationship metadata, and extension installation behavior along the way.

Project configuration now connects the overview and connection screens to runtime settings. Work on connection configuration, migration history, and transactional CLI migration workflows helps keep database changes aligned with the dashboard.

We also implemented workflows for database backups and restores, upgrades, read replicas, resizing, and point-in-time recovery. Availability depends on the runtime and capabilities configured for your project. These changes do not make every infrastructure option available on every plan or deployment. Multigres remains an isolated test deployment rather than a general production high-availability offering.

### Application services connected to projects

**Data APIs.** Project REST and GraphQL workflows are connected to the database, including the original API documentation and GraphiQL interfaces.

**Auth.** Project authentication now connects user management, provider settings, email settings, security controls, hooks, OAuth, passkeys, and authentication logs. We fixed initialization for existing active projects and preserved verified passkey status after a reload.

**Storage.** The Storage dashboard is connected to the project Storage runtime, including file workflows and supported database wrapper integrations. Customer project files now use private object storage behind the Storage service. We verified upload, download, content integrity, and deletion, and added size quota checks to managed writes.

**Realtime.** Project Realtime is connected to the native runtime, with gateway handling and health checks. We fixed publication ownership during project provisioning and added plan-aware connection and message limits.

**Functions.** Edge Function workflows now connect runtime execution, encrypted secrets, monitoring, and native logs. We also verified the CLI deployment lifecycle and corrected log-viewer filters and details.

Customer project authentication emails are connected to our email delivery service. Openstead account emails now use branded templates, giving users a more consistent experience when receiving authentication messages.

### Development workflows and integrations

GitHub repository connections now lead into project selection. We added database branch lifecycle workflows, transactional migration rebasing, and GitHub pull-request preview handling, with validation before provisioning. Availability follows the capabilities enabled for your project.

Database integrations now connect supported Cron, Queues, and webhook workflows. Pipeline work connects the ETL engine, warehouse connector configuration, usage metering, and cleanup when a pipeline is disabled.

The dashboard Assistant is connected to an AI gateway, and Explorer notebook workflows are wired into the platform. Organizations also have a Deploy preview page in navigation. The Deploy page is a preview, not a general-availability announcement for application hosting. Other integrations continue to depend on the credentials and capabilities configured for your organization.

### Logs, reports, and service health

We connected project service logs, function logs, custom reports, query-performance controls, and database advisor checks to their underlying data sources. Report work includes database connection, memory, CPU, network, and disk measurements, alongside fixes to filtering and report creation on mobile.

Log drains gained editable configuration, protected credential handling, HTTP delivery retries, and clearer connection-test failures. Advisor exceptions persist, and health checks include Realtime findings.

For platform-wide health, visit [status.openstead.tech](https://status.openstead.tech). The page now covers the website, dashboard, account service, management API, project runtime, and reference checks for Postgres, connection pooling, Data APIs, project Auth, Storage, Realtime, and Functions.

Those reference checks exercise real operations in an isolated US East workload: database queries, API reads, synthetic sign-in, file upload and download, a WebSocket broadcast, and a function invocation. They indicate the health of the reference environment; they do not inspect every customer project individually.

### Clearer plans and resource allowances

**Pro starts at $29 per month**, and **Team starts at $79 per month**. Billing, upgrade, and new-organization screens now use the current Openstead plan information.

We added plan checks for running projects, organization members, active users, database and file storage usage, and Realtime connections and message delivery. Size checks also cover GraphQL and managed Storage writes, with durable usage accounting supporting quota enforcement.

The plan sidenote now reads: “First project included. Additional projects from $10/mo.” Check the billing page for your plan’s included resources and available options.

### A more consistent dashboard—and fewer interruptions

The dashboard now uses Openstead’s supplied brand assets and Aileron typography. The landing page and documentation use Aileron too. Sign-in backgrounds rotate through optimized halftone images with smooth transitions instead of staying on one image.

We also fixed issues that could interrupt everyday use:

- New-project startup failures caused by database initialization and Realtime publication ownership.
- Stale connection endpoints after unexpected service restarts.
- Dashboard crashes when optional services or billing data were unavailable.
- Production CAPTCHA configuration and site-key validation.
- Navigation, account menu, sidebar, and log-drain editing regressions.
- Outdated branding, contact destinations, and plan prices across several dashboard screens.

We will continue grouping release notes into weekly or monthly roundups so you can follow meaningful changes without reading a separate announcement for every fix.
