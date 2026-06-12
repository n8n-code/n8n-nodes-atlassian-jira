# @n8n-dev/n8n-nodes-atlassian-jira

![atlassian-jira Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-atlassian-jira.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-atlassian-jira)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing atlassian-jira API integrations by hand.**

Every time you connect n8n to atlassian-jira, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to atlassian-jira took 5 minutes, not half a day?**

This node gives you **87+ resources** out of the box: **Announcement Banner**, **Application Roles**, **Audit Records**, **Avatars**, **Dashboards**, and 82 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-atlassian-jira
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-atlassian-jira`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **atlassian-jira API** → paste your API key
3. Drag the **atlassian-jira** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Announcement Banner</b> (2 operations)</summary>

- Get announcement banner configuration
- Put Update announcement banner configuration

</details>

<details>
<summary><b>Application Roles</b> (2 operations)</summary>

- Get all application roles
- Get application role

</details>

<details>
<summary><b>Audit Records</b> (1 operations)</summary>

- Get audit records

</details>

<details>
<summary><b>Avatars</b> (7 operations)</summary>

- Get system avatars by type
- Get avatars
- Post Load avatar
- Delete avatar
- Get avatar image by type
- Get avatar image by ID
- Get avatar image by owner

</details>

<details>
<summary><b>Dashboards</b> (16 operations)</summary>

- Get all dashboards
- Post Create dashboard
- Get available gadgets
- Get Search for dashboards
- Get gadgets
- Post Add gadget to dashboard
- Delete Remove gadget from dashboard
- Put Update gadget on dashboard
- Get dashboard item property keys
- Delete dashboard item property
- Get dashboard item property
- Put Set dashboard item property
- Delete dashboard
- Get dashboard
- Put Update dashboard
- Post Copy dashboard

</details>

<details>
<summary><b>Filters</b> (13 operations)</summary>

- Post Create filter
- Get favorite filters
- Get my filters
- Get Search for filters
- Delete filter
- Get filter
- Put Update filter
- Delete Reset columns
- Get columns
- Put Set columns
- Delete Remove filter as favorite
- Put Add filter as favorite
- Put Change filter owner

</details>

<details>
<summary><b>Filter Sharing</b> (6 operations)</summary>

- Get default share scope
- Put Set default share scope
- Get share permissions
- Post Add share permission
- Delete share permission
- Get share permission

</details>

<details>
<summary><b>Group And User Picker</b> (1 operations)</summary>

- Get Find users and groups

</details>

<details>
<summary><b>Groups</b> (7 operations)</summary>

- Delete Remove group
- Post Create group
- Get Bulk get groups
- Get users from group
- Delete Remove user from group
- Post Add user to group
- Get Find groups

</details>

<details>
<summary><b>Instance Information</b> (1 operations)</summary>

- Get license

</details>

<details>
<summary><b>Issues</b> (14 operations)</summary>

- Get events
- Post Create issue
- Post Bulk create issue
- Get create issue metadata
- Delete issue
- Get issue
- Put Edit issue
- Put Assign issue
- Get changelogs
- Post Get changelogs by IDs
- Get edit issue metadata
- Post Send notification for issue
- Get transitions
- Post Transition issue

</details>

<details>
<summary><b>Issue Attachments</b> (8 operations)</summary>

- Get attachment content
- Get Jira attachment settings
- Get attachment thumbnail
- Delete attachment
- Get attachment metadata
- Get all metadata for an expanded attachment
- Get contents metadata for an expanded attachment
- Post Add attachment

</details>

<details>
<summary><b>Issue Comments</b> (6 operations)</summary>

- Post Get comments by IDs
- Get comments
- Post Add comment
- Delete comment
- Get comment
- Put Update comment

</details>

<details>
<summary><b>Issue Comment Properties</b> (4 operations)</summary>

- Get comment property keys
- Delete comment property
- Get comment property
- Put Set comment property

</details>

<details>
<summary><b>Issue Fields</b> (8 operations)</summary>

- Get fields
- Post Create custom field
- Get fields paginated
- Get fields in trash paginated
- Put Update custom field
- Delete custom field
- Post Restore custom field from trash
- Post Move custom field to trash

</details>

<details>
<summary><b>Issue Field Configurations</b> (15 operations)</summary>

- Get all field configurations
- Post Create field configuration
- Delete field configuration
- Put Update field configuration
- Get field configuration items
- Put Update field configuration items
- Get all field configuration schemes
- Post Create field configuration scheme
- Get field configuration issue type items
- Get field configuration schemes for projects
- Put Assign field configuration scheme to project
- Delete field configuration scheme
- Put Update field configuration scheme
- Put Assign issue types to field configurations
- Post Remove issue types from field configuration scheme

</details>

<details>
<summary><b>Issue Custom Field Contexts</b> (13 operations)</summary>

- Get custom field contexts
- Post Create custom field context
- Get custom field contexts default values
- Put Set custom field contexts default values
- Get issue types for custom field context
- Post Get custom field contexts for projects and issue types
- Get project mappings for custom field context
- Delete custom field context
- Put Update custom field context
- Put Add issue types to context
- Post Remove issue types from context
- Put Assign custom field context to projects
- Post Remove custom field context from projects

</details>

<details>
<summary><b>Issue Custom Field Options</b> (6 operations)</summary>

- Get custom field option
- Get custom field options context
- Post Create custom field options context
- Put Update custom field options context
- Put Reorder custom field options context
- Delete custom field options context

</details>

<details>
<summary><b>Issue Custom Field Options Apps</b> (8 operations)</summary>

- Get all issue field options
- Post Create issue field option
- Get selectable issue field options
- Get visible issue field options
- Delete issue field option
- Get issue field option
- Put Update issue field option
- Delete Replace issue field option

</details>

<details>
<summary><b>Issue Custom Field Values Apps</b> (2 operations)</summary>

- Post Update custom fields
- Put Update custom field value

</details>

<details>
<summary><b>Issue Custom Field Configuration Apps</b> (2 operations)</summary>

- Get custom field configurations
- Put Update custom field configurations

</details>

<details>
<summary><b>Issue Links</b> (3 operations)</summary>

- Post Create issue link
- Delete issue link
- Get issue link

</details>

<details>
<summary><b>Issue Link Types</b> (5 operations)</summary>

- Get issue link types
- Post Create issue link type
- Delete issue link type
- Get issue link type
- Put Update issue link type

</details>

<details>
<summary><b>Issue Properties</b> (8 operations)</summary>

- Post Bulk set issues properties by list
- Post Bulk set issue properties by issue
- Delete Bulk delete issue property
- Put Bulk set issue property
- Get issue property keys
- Delete issue property
- Get issue property
- Put Set issue property

</details>

<details>
<summary><b>Issue Remote Links</b> (6 operations)</summary>

- Delete remote issue link by global ID
- Get remote issue links
- Post Create or update remote issue link
- Delete remote issue link by ID
- Get remote issue link by ID
- Put Update remote issue link by ID

</details>

<details>
<summary><b>Issue Search</b> (4 operations)</summary>

- Get issue picker suggestions
- Post Check issues against JQL
- Get Search for issues using JQL GET
- Post Search for issues using JQL POST

</details>

<details>
<summary><b>Issue Security Level</b> (2 operations)</summary>

- Get issue security level members
- Get issue security level

</details>

<details>
<summary><b>Issue Security Schemes</b> (2 operations)</summary>

- Get issue security schemes
- Get issue security scheme

</details>

<details>
<summary><b>Issue Types</b> (8 operations)</summary>

- Get all issue types for user
- Post Create issue type
- Get issue types for project
- Delete issue type
- Get issue type
- Put Update issue type
- Get alternative issue types
- Post Load issue type avatar

</details>

<details>
<summary><b>Issue Type Schemes</b> (10 operations)</summary>

- Get all issue type schemes
- Post Create issue type scheme
- Get issue type scheme items
- Get issue type schemes for projects
- Put Assign issue type scheme to project
- Delete issue type scheme
- Put Update issue type scheme
- Put Add issue types to issue type scheme
- Put Change order of issue types
- Delete Remove issue type from issue type scheme

</details>

<details>
<summary><b>Issue Type Screen Schemes</b> (11 operations)</summary>

- Get issue type screen schemes
- Post Create issue type screen scheme
- Get issue type screen scheme items
- Get issue type screen schemes for projects
- Put Assign issue type screen scheme to project
- Delete issue type screen scheme
- Put Update issue type screen scheme
- Put Append mappings to issue type screen scheme
- Put Update issue type screen scheme default screen scheme
- Post Remove mappings from issue type screen scheme
- Get issue type screen scheme projects

</details>

<details>
<summary><b>Issue Type Properties</b> (4 operations)</summary>

- Get issue type property keys
- Delete issue type property
- Get issue type property
- Put Set issue type property

</details>

<details>
<summary><b>Issue Votes</b> (3 operations)</summary>

- Delete vote
- Get votes
- Post Add vote

</details>

<details>
<summary><b>Issue Watchers</b> (4 operations)</summary>

- Post Get is watching issue bulk
- Delete watcher
- Get issue watchers
- Post Add watcher

</details>

<details>
<summary><b>Issue Worklogs</b> (8 operations)</summary>

- Get issue worklogs
- Post Add worklog
- Delete worklog
- Get worklog
- Put Update worklog
- Get IDs of deleted worklogs
- Post Get worklogs
- Get IDs of updated worklogs

</details>

<details>
<summary><b>Issue Worklog Properties</b> (4 operations)</summary>

- Get worklog property keys
- Delete worklog property
- Get worklog property
- Put Set worklog property

</details>

<details>
<summary><b>Jira Expressions</b> (2 operations)</summary>

- Post Analyse Jira expression
- Post Evaluate Jira expression

</details>

<details>
<summary><b>Jira Settings</b> (4 operations)</summary>

- Get application property
- Get advanced settings
- Put Set application property
- Get global settings

</details>

<details>
<summary><b>JQL</b> (6 operations)</summary>

- Get field reference data GET
- Post Get field reference data POST
- Get field auto complete suggestions
- Post Parse JQL query
- Post Convert user identifiers to account IDs in JQL queries
- Post Sanitize JQL queries

</details>

<details>
<summary><b>Labels</b> (1 operations)</summary>

- Get all labels

</details>

<details>
<summary><b>Project Components</b> (7 operations)</summary>

- Post Create component
- Delete component
- Get component
- Put Update component
- Get component issues count
- Get project components paginated
- Get project components

</details>

<details>
<summary><b>Screens</b> (7 operations)</summary>

- Get screens for a field
- Get screens
- Post Create screen
- Post Add field to default screen
- Delete screen
- Put Update screen
- Get available screen fields

</details>

<details>
<summary><b>Time Tracking</b> (5 operations)</summary>

- Get selected time tracking provider
- Put Select time tracking provider
- Get all time tracking providers
- Get time tracking settings
- Put Set time tracking settings

</details>

<details>
<summary><b>UI Modifications Apps</b> (4 operations)</summary>

- Get UI modifications
- Post Create UI modification
- Delete UI modification
- Put Update UI modification

</details>

<details>
<summary><b>Issue Navigator Settings</b> (2 operations)</summary>

- Get issue navigator default columns
- Put Set issue navigator default columns

</details>

<details>
<summary><b>Issue Notification Schemes</b> (8 operations)</summary>

- Get notification schemes paginated
- Post Create notification scheme
- Get projects using notification schemes paginated
- Get notification scheme
- Put Update notification scheme
- Put Add notifications to notification scheme
- Delete notification scheme
- Delete Remove notification from notification scheme

</details>

<details>
<summary><b>Issue Priorities</b> (7 operations)</summary>

- Post Create priority
- Put Set default priority
- Put Move priorities
- Get Search priorities
- Delete priority
- Get priority
- Put Update priority

</details>

<details>
<summary><b>Issue Resolutions</b> (7 operations)</summary>

- Post Create resolution
- Put Set default resolution
- Put Move resolutions
- Get Search resolutions
- Delete resolution
- Get resolution
- Put Update resolution

</details>

<details>
<summary><b>License Metrics</b> (2 operations)</summary>

- Get approximate license count
- Get approximate application license count

</details>

<details>
<summary><b>Myself</b> (5 operations)</summary>

- Delete preference
- Get preference
- Put Set preference
- Get locale
- Get current user

</details>

<details>
<summary><b>Permissions</b> (4 operations)</summary>

- Get my permissions
- Get all permissions
- Post Get bulk permissions
- Post Get permitted projects

</details>

<details>
<summary><b>Permission Schemes</b> (9 operations)</summary>

- Get all permission schemes
- Post Create permission scheme
- Delete permission scheme
- Get permission scheme
- Put Update permission scheme
- Get permission scheme grants
- Post Create permission grant
- Delete permission scheme grant
- Get permission scheme grant

</details>

<details>
<summary><b>Projects</b> (10 operations)</summary>

- Post Create project
- Get recent projects
- Get projects paginated
- Delete project
- Get project
- Put Update project
- Post Archive project
- Post Delete project asynchronously
- Post Restore deleted or archived project
- Get all statuses for project

</details>

<details>
<summary><b>Project Avatars</b> (4 operations)</summary>

- Put Set project avatar
- Delete project avatar
- Post Load project avatar
- Get all project avatars

</details>

<details>
<summary><b>Project Categories</b> (5 operations)</summary>

- Get all project categories
- Post Create project category
- Delete project category
- Get project category by ID
- Put Update project category

</details>

<details>
<summary><b>Project Email</b> (2 operations)</summary>

- Get project s sender email
- Put Set project s sender email

</details>

<details>
<summary><b>Project Features</b> (2 operations)</summary>

- Get project features
- Put Set project feature state

</details>

<details>
<summary><b>Project Key And Name Validation</b> (3 operations)</summary>

- Get Validate project key
- Get valid project key
- Get valid project name

</details>

<details>
<summary><b>Project Permission Schemes</b> (4 operations)</summary>

- Get project issue security scheme
- Get assigned permission scheme
- Put Assign permission scheme
- Get project issue security levels

</details>

<details>
<summary><b>Project Properties</b> (4 operations)</summary>

- Get project property keys
- Delete project property
- Get project property
- Put Set project property

</details>

<details>
<summary><b>Project Roles</b> (9 operations)</summary>

- Get project roles for project
- Get project role for project
- Get project role details
- Get all project roles
- Post Create project role
- Delete project role
- Get project role by ID
- Post Partial update project role
- Put Fully update project role

</details>

<details>
<summary><b>Project Role Actors</b> (6 operations)</summary>

- Delete actors from project role
- Post Add actors to project role
- Put Set actors for project role
- Delete default actors from project role
- Get default actors for project role
- Post Add default actors to project role

</details>

<details>
<summary><b>Project Types</b> (4 operations)</summary>

- Get all project types
- Get licensed project types
- Get project type by key
- Get accessible project type by key

</details>

<details>
<summary><b>Project Versions</b> (10 operations)</summary>

- Get project versions paginated
- Get project versions
- Post Create version
- Get version
- Put Update version
- Put Merge versions
- Post Move version
- Get version s related issues count
- Post Delete and replace version
- Get version s unresolved issues count

</details>

<details>
<summary><b>Screen Tabs</b> (5 operations)</summary>

- Get all screen tabs
- Post Create screen tab
- Delete screen tab
- Put Update screen tab
- Post Move screen tab

</details>

<details>
<summary><b>Screen Tab Fields</b> (4 operations)</summary>

- Get all screen tab fields
- Post Add screen tab field
- Delete Remove screen tab field
- Post Move screen tab field

</details>

<details>
<summary><b>Screen Schemes</b> (4 operations)</summary>

- Get screen schemes
- Post Create screen scheme
- Delete screen scheme
- Put Update screen scheme

</details>

<details>
<summary><b>Server Info</b> (1 operations)</summary>

- Get Jira instance info

</details>

<details>
<summary><b>Status</b> (5 operations)</summary>

- Delete Bulk delete Statuses
- Get Bulk get statuses
- Post Bulk create statuses
- Put Bulk update statuses
- Get Search statuses paginated

</details>

<details>
<summary><b>Tasks</b> (2 operations)</summary>

- Get task
- Post Cancel task

</details>

<details>
<summary><b>Users</b> (13 operations)</summary>

- Delete user
- Get user
- Post Create user
- Get Bulk get users
- Get account IDs for users
- Delete Reset user default columns
- Get user default columns
- Put Set user default columns
- Get user email
- Get user email bulk
- Get user groups
- Get all users default
- Get all users

</details>

<details>
<summary><b>User Properties</b> (4 operations)</summary>

- Get user property keys
- Delete user property
- Get user property
- Put Set user property

</details>

<details>
<summary><b>User Search</b> (8 operations)</summary>

- Get Find users assignable to projects
- Get Find users assignable to issues
- Get Find users with permissions
- Get Find users for picker
- Get Find users
- Get Find users by query
- Get Find user keys by query
- Get Find users with browse permission

</details>

<details>
<summary><b>Webhooks</b> (5 operations)</summary>

- Delete webhooks by ID
- Get dynamic webhooks for app
- Post Register dynamic webhooks
- Get failed webhooks
- Put Extend WEBHOOK life

</details>

<details>
<summary><b>Workflows</b> (3 operations)</summary>

- Post Create workflow
- Get workflows paginated
- Delete inactive workflow

</details>

<details>
<summary><b>Workflow Transition Rules</b> (3 operations)</summary>

- Get workflow transition rule configurations
- Put Update workflow transition rule configurations
- Put Delete workflow transition rule configurations

</details>

<details>
<summary><b>Workflow Schemes</b> (14 operations)</summary>

- Get all workflow schemes
- Post Create workflow scheme
- Delete workflow scheme
- Get workflow scheme
- Put Update workflow scheme
- Delete default workflow
- Get default workflow
- Put Update default workflow
- Delete workflow for issue type in workflow scheme
- Get workflow for issue type in workflow scheme
- Put Set workflow for issue type in workflow scheme
- Delete issue types for workflow in workflow scheme
- Get issue types for workflows in workflow scheme
- Put Set issue types for workflow in workflow scheme

</details>

<details>
<summary><b>Workflow Scheme Project Associations</b> (2 operations)</summary>

- Get workflow scheme project associations
- Put Assign workflow scheme to project

</details>

<details>
<summary><b>Workflow Scheme Drafts</b> (14 operations)</summary>

- Post Create draft workflow scheme
- Delete draft workflow scheme
- Get draft workflow scheme
- Put Update draft workflow scheme
- Delete draft default workflow
- Get draft default workflow
- Put Update draft default workflow
- Delete workflow for issue type in draft workflow scheme
- Get workflow for issue type in draft workflow scheme
- Put Set workflow for issue type in draft workflow scheme
- Post Publish draft workflow scheme
- Delete issue types for workflow in draft workflow scheme
- Get issue types for workflows in draft workflow scheme
- Put Set issue types for workflow in workflow scheme

</details>

<details>
<summary><b>Workflow Statuses</b> (2 operations)</summary>

- Get all statuses
- Get status

</details>

<details>
<summary><b>Workflow Status Categories</b> (2 operations)</summary>

- Get all status categories
- Get status category

</details>

<details>
<summary><b>Workflow Transition Properties</b> (4 operations)</summary>

- Delete workflow transition property
- Get workflow transition properties
- Post Create workflow transition property
- Put Update workflow transition property

</details>

<details>
<summary><b>App Properties</b> (4 operations)</summary>

- Get app properties
- Delete app property
- Get app property
- Put Set app property

</details>

<details>
<summary><b>Dynamic Modules</b> (3 operations)</summary>

- Delete Remove modules
- Get modules
- Post Register modules

</details>

<details>
<summary><b>App Migration</b> (3 operations)</summary>

- Put Bulk update custom field value
- Put Bulk update entity properties
- Post Get workflow transition rule configurations

</details>

<details>
<summary><b>Default</b> (2 operations)</summary>

- Get precomputation
- Post Update precomputations

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from atlassian-jira docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official atlassian-jira OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **atlassian-jira** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the atlassian-jira API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
