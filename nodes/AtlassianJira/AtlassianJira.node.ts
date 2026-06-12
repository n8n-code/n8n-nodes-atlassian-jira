import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { announcementBannerDescription } from './resources/announcement-banner';
import { applicationRolesDescription } from './resources/application-roles';
import { auditRecordsDescription } from './resources/audit-records';
import { avatarsDescription } from './resources/avatars';
import { dashboardsDescription } from './resources/dashboards';
import { filtersDescription } from './resources/filters';
import { filterSharingDescription } from './resources/filter-sharing';
import { groupAndUserPickerDescription } from './resources/group-and-user-picker';
import { groupsDescription } from './resources/groups';
import { instanceInformationDescription } from './resources/instance-information';
import { issuesDescription } from './resources/issues';
import { issueAttachmentsDescription } from './resources/issue-attachments';
import { issueCommentsDescription } from './resources/issue-comments';
import { issueCommentPropertiesDescription } from './resources/issue-comment-properties';
import { issueFieldsDescription } from './resources/issue-fields';
import { issueFieldConfigurationsDescription } from './resources/issue-field-configurations';
import { issueCustomFieldContextsDescription } from './resources/issue-custom-field-contexts';
import { issueCustomFieldOptionsDescription } from './resources/issue-custom-field-options';
import { issueCustomFieldOptionsAppsDescription } from './resources/issue-custom-field-options-apps';
import { issueCustomFieldValuesAppsDescription } from './resources/issue-custom-field-values-apps';
import { issueCustomFieldConfigurationAppsDescription } from './resources/issue-custom-field-configuration-apps';
import { issueLinksDescription } from './resources/issue-links';
import { issueLinkTypesDescription } from './resources/issue-link-types';
import { issuePropertiesDescription } from './resources/issue-properties';
import { issueRemoteLinksDescription } from './resources/issue-remote-links';
import { issueSearchDescription } from './resources/issue-search';
import { issueSecurityLevelDescription } from './resources/issue-security-level';
import { issueSecuritySchemesDescription } from './resources/issue-security-schemes';
import { issueTypesDescription } from './resources/issue-types';
import { issueTypeSchemesDescription } from './resources/issue-type-schemes';
import { issueTypeScreenSchemesDescription } from './resources/issue-type-screen-schemes';
import { issueTypePropertiesDescription } from './resources/issue-type-properties';
import { issueVotesDescription } from './resources/issue-votes';
import { issueWatchersDescription } from './resources/issue-watchers';
import { issueWorklogsDescription } from './resources/issue-worklogs';
import { issueWorklogPropertiesDescription } from './resources/issue-worklog-properties';
import { jiraExpressionsDescription } from './resources/jira-expressions';
import { jiraSettingsDescription } from './resources/jira-settings';
import { jqlDescription } from './resources/jql';
import { labelsDescription } from './resources/labels';
import { projectComponentsDescription } from './resources/project-components';
import { screensDescription } from './resources/screens';
import { timeTrackingDescription } from './resources/time-tracking';
import { uiModificationsAppsDescription } from './resources/ui-modifications-apps';
import { issueNavigatorSettingsDescription } from './resources/issue-navigator-settings';
import { issueNotificationSchemesDescription } from './resources/issue-notification-schemes';
import { issuePrioritiesDescription } from './resources/issue-priorities';
import { issueResolutionsDescription } from './resources/issue-resolutions';
import { licenseMetricsDescription } from './resources/license-metrics';
import { myselfDescription } from './resources/myself';
import { permissionsDescription } from './resources/permissions';
import { permissionSchemesDescription } from './resources/permission-schemes';
import { projectsDescription } from './resources/projects';
import { projectAvatarsDescription } from './resources/project-avatars';
import { projectCategoriesDescription } from './resources/project-categories';
import { projectEmailDescription } from './resources/project-email';
import { projectFeaturesDescription } from './resources/project-features';
import { projectKeyAndNameValidationDescription } from './resources/project-key-and-name-validation';
import { projectPermissionSchemesDescription } from './resources/project-permission-schemes';
import { projectPropertiesDescription } from './resources/project-properties';
import { projectRolesDescription } from './resources/project-roles';
import { projectRoleActorsDescription } from './resources/project-role-actors';
import { projectTypesDescription } from './resources/project-types';
import { projectVersionsDescription } from './resources/project-versions';
import { screenTabsDescription } from './resources/screen-tabs';
import { screenTabFieldsDescription } from './resources/screen-tab-fields';
import { screenSchemesDescription } from './resources/screen-schemes';
import { serverInfoDescription } from './resources/server-info';
import { statusDescription } from './resources/status';
import { tasksDescription } from './resources/tasks';
import { usersDescription } from './resources/users';
import { userPropertiesDescription } from './resources/user-properties';
import { userSearchDescription } from './resources/user-search';
import { webhooksDescription } from './resources/webhooks';
import { workflowsDescription } from './resources/workflows';
import { workflowTransitionRulesDescription } from './resources/workflow-transition-rules';
import { workflowSchemesDescription } from './resources/workflow-schemes';
import { workflowSchemeProjectAssociationsDescription } from './resources/workflow-scheme-project-associations';
import { workflowSchemeDraftsDescription } from './resources/workflow-scheme-drafts';
import { workflowStatusesDescription } from './resources/workflow-statuses';
import { workflowStatusCategoriesDescription } from './resources/workflow-status-categories';
import { workflowTransitionPropertiesDescription } from './resources/workflow-transition-properties';
import { appPropertiesDescription } from './resources/app-properties';
import { dynamicModulesDescription } from './resources/dynamic-modules';
import { appMigrationDescription } from './resources/app-migration';
import { defaultDescription } from './resources/default';

export class AtlassianJira implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Atlassian Jira',
                name: 'N8nDevAtlassianJira',
                icon: { light: 'file:./atlassian-jira.png', dark: 'file:./atlassian-jira.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Jira Cloud platform REST API documentation',
                defaults: { name: 'Atlassian Jira' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAtlassianJiraApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Announcement Banner",
					"value": "Announcement Banner",
					"description": "This resource represents an announcement banner. Use it to retrieve and update banner configuration."
				},
				{
					"name": "Application Roles",
					"value": "Application Roles",
					"description": "This resource represents application roles. Use it to get details of an application role or all application roles."
				},
				{
					"name": "Audit Records",
					"value": "Audit Records",
					"description": "This resource represents audits that record activities undertaken in Jira. Use it to get a list of audit records."
				},
				{
					"name": "Avatars",
					"value": "Avatars",
					"description": "This resource represents system and custom avatars. Use it to obtain the details of system or custom avatars, add and remove avatars from a project or issue type, and obtain avatar images."
				},
				{
					"name": "Dashboards",
					"value": "Dashboards",
					"description": "This resource represents dashboards. Use it to obtain the details of dashboards as well as get, create, update, or remove item properties and gadgets from dashboards."
				},
				{
					"name": "Filters",
					"value": "Filters",
					"description": "This resource represents [filters](https://confluence.atlassian.com/x/eQiiLQ). Use it to get, create, update, or delete filters. Also use it to configure the columns for a filter and set favorite filters."
				},
				{
					"name": "Filter Sharing",
					"value": "Filter Sharing",
					"description": "This resource represents options for sharing [filters](#api-group-Filters). Use it to get share scopes as well as add and remove share scopes from filters."
				},
				{
					"name": "Group And User Picker",
					"value": "Group And User Picker",
					"description": "This resource represents a list of users and a list of groups. Use it to obtain the details to populate user and group picker suggestions list."
				},
				{
					"name": "Groups",
					"value": "Groups",
					"description": "This resource represents groups of users. Use it to get, create, find, and delete groups as well as add and remove users from groups. (\\[WARNING\\] The standard Atlassian group names are default names only and can be edited or deleted. For example, an admin or Atlassian support could delete the default group jira-software-users or rename it to jsw-users at any point. See https://support.atlassian.com/user-management/docs/create-and-update-groups/ for details.)"
				},
				{
					"name": "Instance Information",
					"value": "Instance Information",
					"description": "This resource represents information about the Jira instance. Use it to get license details."
				},
				{
					"name": "Issues",
					"value": "Issues",
					"description": "This resource represents Jira issues. Use it to:\n\n *  create or edit issues, individually or in bulk.\n *  retrieve metadata about the options for creating or editing issues.\n *  delete an issue.\n *  assign a user to an issue.\n *  get issue changelogs.\n *  send notifications about an issue.\n *  get details of the transitions available for an issue.\n *  transition an issue."
				},
				{
					"name": "Issue Attachments",
					"value": "Issue Attachments",
					"description": "This resource represents issue attachments and the attachment settings for Jira. Use it to get the metadata for an attachment, delete an attachment, and view the metadata for the contents of an attachment. Also, use it to get the attachment settings for Jira."
				},
				{
					"name": "Issue Comments",
					"value": "Issue Comments",
					"description": "This resource represents issue comments. Use it to:\n\n *  get, create, update, and delete a comment from an issue.\n *  get all comments from issue.\n *  get a list of comments by comment ID."
				},
				{
					"name": "Issue Comment Properties",
					"value": "Issue Comment Properties",
					"description": "This resource represents [issue comment](#api-group-Issue-comments) properties, which provides for storing custom data against an issue comment. Use is to get, set, and delete issue comment properties as well as obtain the keys of all properties on a comment. Comment properties are a type of [entity property](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/)."
				},
				{
					"name": "Issue Fields",
					"value": "Issue Fields",
					"description": "This resource represents issue fields, both system and custom fields. Use it to get fields, field configurations, and create custom fields."
				},
				{
					"name": "Issue Field Configurations",
					"value": "Issue Field Configurations",
					"description": "This resource represents issue field configurations. Use it to get, set, and delete field configurations and field configuration schemes."
				},
				{
					"name": "Issue Custom Field Contexts",
					"value": "Issue Custom Field Contexts",
					"description": "This resource represents issue custom field contexts. Use it to:\n\n *  get, create, update, and delete custom field contexts.\n *  get context to issue types and projects mappings.\n *  get custom field contexts for projects and issue types.\n *  assign custom field contexts to projects.\n *  remove custom field contexts from projects.\n *  add issue types to custom field contexts."
				},
				{
					"name": "Issue Custom Field Options",
					"value": "Issue Custom Field Options",
					"description": "This resource represents custom issue field select list options created in Jira or using the REST API. This resource supports the following field types:\n\n *  Checkboxes.\n *  Radio Buttons.\n *  Select List (single choice).\n *  Select List (multiple choices).\n *  Select List (cascading).\n\nSee [Issue custom field options (apps)](#api-group-Issue-custom-field-options--apps-) to manipulate custom issue field select list options created by a Connect app.\n\nUse it to retrieve, create, update, order, and delete custom field options."
				},
				{
					"name": "Issue Custom Field Options Apps",
					"value": "Issue Custom Field Options Apps",
					"description": "This resource represents custom issue field select list options created by a Connect app. See [Issue custom field options](#api-group-Issue-custom-field-options) to manipulate options created in Jira or using the REST API.\n\nA select list issue field is a type of [issue field](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field/) that enables a user to select an option from a list. Use it to add, remove, and update the options of a select list issue field."
				},
				{
					"name": "Issue Custom Field Values Apps",
					"value": "Issue Custom Field Values Apps",
					"description": "This resource represents the values of custom fields added by [Forge apps](https://developer.atlassian.com/platform/forge/). Use it to update the value of a custom field on issues."
				},
				{
					"name": "Issue Custom Field Configuration Apps",
					"value": "Issue Custom Field Configuration Apps",
					"description": "This resource represents configurations stored against a custom field context by a [Forge app](https://developer.atlassian.com/platform/forge/). Configurations are information used by the Forge app at runtime to determine how to handle or process the data in a custom field in a given context. Use this resource to set and read configurations."
				},
				{
					"name": "Issue Links",
					"value": "Issue Links",
					"description": "This resource represents links between issues. Use it to get, create, and delete links between issues.\n\nTo use it, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled."
				},
				{
					"name": "Issue Link Types",
					"value": "Issue Link Types",
					"description": "This resource represents [issue link](#api-group-Issue-links) types. Use it to get, create, update, and delete link issue types as well as get lists of all link issue types.\n\nTo use it, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled."
				},
				{
					"name": "Issue Properties",
					"value": "Issue Properties",
					"description": "This resource represents [issue](#api-group-Issues) properties, which provides for storing custom data against an issue. Use it to get, set, and delete issue properties as well as obtain details of all properties on an issue. Operations to bulk update and delete issue properties are also provided. Issue properties are a type of [entity property](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/)."
				},
				{
					"name": "Issue Remote Links",
					"value": "Issue Remote Links",
					"description": "This resource represents remote issue links, a way of linking Jira to information in other systems. Use it to get, create, update, and delete remote issue links either by ID or global ID. The global ID provides a way of accessing remote issue links using information about the item's remote system host and remote system identifier."
				},
				{
					"name": "Issue Search",
					"value": "Issue Search",
					"description": "This resource represents various ways to search for issues. Use it to search for issues with a JQL query and find issues to populate an issue picker."
				},
				{
					"name": "Issue Security Level",
					"value": "Issue Security Level",
					"description": "This resource represents issue security levels. Use it to obtain the details of any issue security level. For more information about issue security levels, see [Configuring issue-level security](https://confluence.atlassian.com/x/J4lKLg)."
				},
				{
					"name": "Issue Security Schemes",
					"value": "Issue Security Schemes",
					"description": "This resource represents issue security schemes. Use it to get an issue security scheme or list of issues security schemes.\n\nIssue security schemes control which users or groups of users can view an issue. When an issue security scheme is associated with a project, its security levels can be applied to issues in that project. Sub-tasks also inherit the security level of their parent issue."
				},
				{
					"name": "Issue Types",
					"value": "Issue Types",
					"description": "This resource represents issues types. Use it to:\n\n *  get, create, update, and delete issue types.\n *  get all issue types for a user.\n *  get alternative issue types.\n *  set an avatar for an issue type."
				},
				{
					"name": "Issue Type Schemes",
					"value": "Issue Type Schemes",
					"description": "This resource represents issue type schemes in classic projects. Use it to:\n\n *  get issue type schemes and a list of the projects that use them.\n *  associate issue type schemes with projects.\n *  add issue types to issue type schemes.\n *  delete issue types from issue type schemes.\n *  create, update, and delete issue type schemes.\n *  change the order of issue types in issue type schemes."
				},
				{
					"name": "Issue Type Screen Schemes",
					"value": "Issue Type Screen Schemes",
					"description": "This resource represents issue type screen schemes. Use it to:\n\n *  get issue type screen schemes and a list of the projects that use them.\n *  create issue type screen schemes.\n *  update issue type screen schemes.\n *  delete issue type screen schemes.\n *  associate issue type screen schemes with projects.\n *  append issue type to screen scheme mappings to issue type screen schemes.\n *  remove issue type to screen scheme mappings from issue type screen schemes.\n *  update default screen scheme of issue type screen scheme."
				},
				{
					"name": "Issue Type Properties",
					"value": "Issue Type Properties",
					"description": "This resource represents [issue type](#api-group-Issue-types) properties, which provides for storing custom data against an issue type. Use it to get, create, and delete issue type properties as well as obtain the keys of all properties on a issues type. Issue type properties are a type of [entity property](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/)."
				},
				{
					"name": "Issue Votes",
					"value": "Issue Votes",
					"description": "This resource represents votes cast by users on an issue. Use it to get details of votes on an issue as well as cast and withdrawal votes."
				},
				{
					"name": "Issue Watchers",
					"value": "Issue Watchers",
					"description": "This resource represents users watching an issue. Use it to get details of users watching an issue as well as start and stop a user watching an issue."
				},
				{
					"name": "Issue Worklogs",
					"value": "Issue Worklogs",
					"description": "This resource represents issue worklogs. Use it to:\n\n *  get, create, update, and delete worklogs.\n *  obtain lists of updated or deleted worklogs."
				},
				{
					"name": "Issue Worklog Properties",
					"value": "Issue Worklog Properties",
					"description": "This resource represents [issue worklog](#api-group-Issue-worklogs) properties, which provides for storing custom data against an issue worklog. Use it to get, create, and delete issue worklog properties as well as obtain the keys of all properties on a issue worklog. Issue worklog properties are a type of [entity property](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/)."
				},
				{
					"name": "Jira Expressions",
					"value": "Jira Expressions",
					"description": "This resource is a collection of operations for [Jira expressions](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/)."
				},
				{
					"name": "Jira Settings",
					"value": "Jira Settings",
					"description": "This resource represents various settings in Jira. Use it to get and update Jira settings and properties."
				},
				{
					"name": "JQL",
					"value": "JQL",
					"description": "This resource represents JQL search auto-complete details. Use it to obtain JQL search auto-complete data and suggestions for use in programmatic construction of queries or custom query builders. It also provides operations to:\n\n *  convert one or more JQL queries with user identifiers (username or user key) to equivalent JQL queries with account IDs.\n *  convert readable details in one or more JQL queries to IDs where a user doesn't have permission to view the entity whose details are readable."
				},
				{
					"name": "Labels",
					"value": "Labels",
					"description": "This resource represents available labels. Use it to get available labels for the global label field."
				},
				{
					"name": "Project Components",
					"value": "Project Components",
					"description": "This resource represents project components. Use it to get, create, update, and delete project components. Also get components for project and get a count of issues by component."
				},
				{
					"name": "Screens",
					"value": "Screens",
					"description": "This resource represents the screens used to record issue details. Use it to:\n\n *  get details of all screens.\n *  get details of all the fields available for use on screens.\n *  create screens.\n *  delete screens.\n *  update screens.\n *  add a field to the default screen."
				},
				{
					"name": "Time Tracking",
					"value": "Time Tracking",
					"description": "This resource represents time tracking and time tracking providers. Use it to get and set the time tracking provider, get and set the time tracking options, and disable time tracking."
				},
				{
					"name": "UI Modifications Apps",
					"value": "UI Modifications Apps",
					"description": "UI modifications is an experimental feature available for **Forge apps only**. It enables Forge apps to control how selected Jira fields behave on global create issue dialog. For example: hide specific fields, set them as required, etc."
				},
				{
					"name": "Issue Navigator Settings",
					"value": "Issue Navigator Settings",
					"description": "This resource represents issue navigator settings. Use it to get and set issue navigator default columns."
				},
				{
					"name": "Issue Notification Schemes",
					"value": "Issue Notification Schemes",
					"description": "This resource represents notification schemes, lists of events and the recipients who will receive notifications for those events. Use it to get details of a notification scheme and a list of notification schemes.\n\n### About notification schemes ###\n\nA notification scheme is a list of events and recipients who will receive notifications for those events. The list is contained within the `notificationSchemeEvents` object and contains pairs of `events` and `notifications`:\n\n *  `event` Identifies the type of event. The events can be [Jira system events](https://confluence.atlassian.com/x/8YdKLg#Creatinganotificationscheme-eventsEvents) or [custom events](https://confluence.atlassian.com/x/AIlKLg).\n *  `notifications` Identifies the [recipients](https://confluence.atlassian.com/x/8YdKLg#Creatinganotificationscheme-recipientsRecipients) of notifications for each event. Recipients can be any of the following types:\n    \n     *  `CurrentAssignee`\n     *  `Reporter`\n     *  `CurrentUser`\n     *  `ProjectLead`\n     *  `ComponentLead`\n     *  `User` (the `parameter` is the user key)\n     *  `Group` (the `parameter` is the group name)\n     *  `ProjectRole` (the `parameter` is the project role ID)\n     *  `EmailAddress`\n     *  `AllWatchers`\n     *  `UserCustomField` (the `parameter` is the ID of the custom field)\n     *  `GroupCustomField`(the `parameter` is the ID of the custom field)"
				},
				{
					"name": "Issue Priorities",
					"value": "Issue Priorities",
					"description": "This resource represents issue priorities. Use it to get, create and update issue priorities and details for individual issue priorities."
				},
				{
					"name": "Issue Resolutions",
					"value": "Issue Resolutions",
					"description": "This resource represents issue resolution values. Use it to obtain a list of all issue resolution values and the details of individual resolution values."
				},
				{
					"name": "License Metrics",
					"value": "License Metrics",
					"description": "This resource represents license metrics. Use it to get available metrics for Jira licences."
				},
				{
					"name": "Myself",
					"value": "Myself",
					"description": "This resource represents information about the current user, such as basic details, group membership, application roles, preferences, and locale. Use it to get, create, update, and delete (restore default) values of the user's preferences and locale."
				},
				{
					"name": "Permissions",
					"value": "Permissions",
					"description": "This resource represents permissions. Use it to obtain details of all permissions and determine whether the user has certain permissions."
				},
				{
					"name": "Permission Schemes",
					"value": "Permission Schemes",
					"description": "This resource represents permission schemes. Use it to get, create, update, and delete permission schemes as well as get, create, update, and delete details of the permissions granted in those schemes."
				},
				{
					"name": "Projects",
					"value": "Projects",
					"description": "This resource represents projects. Use it to get, create, update, and delete projects. Also get statuses available to a project, a project's notification schemes, and update a project's type."
				},
				{
					"name": "Project Avatars",
					"value": "Project Avatars",
					"description": "This resource represents avatars associated with a project. Use it to get, load, set, and remove project avatars."
				},
				{
					"name": "Project Categories",
					"value": "Project Categories",
					"description": "This resource represents project categories. Use it to create, update, and delete project categories as well as obtain a list of all project categories and details of individual categories. For more information on managing project categories, see [Adding, assigning, and deleting project categories](https://confluence.atlassian.com/x/-A5WMg)."
				},
				{
					"name": "Project Email",
					"value": "Project Email",
					"description": "This resource represents the email address used to send a project's notifications. Use it to get and set the [project's sender email address](https://confluence.atlassian.com/x/dolKLg)."
				},
				{
					"name": "Project Features",
					"value": "Project Features",
					"description": "This resource represents project features. Use it to get the list of features for a project and modify the state of a feature. The project feature endpoint is available only for Jira Software, both for team- and company-managed projects."
				},
				{
					"name": "Project Key And Name Validation",
					"value": "Project Key And Name Validation",
					"description": "This resource provides validation for project keys and names."
				},
				{
					"name": "Project Permission Schemes",
					"value": "Project Permission Schemes",
					"description": "This resource represents permission schemes for a project. Use this resource to:\n\n *  get details of a project's issue security levels available to the calling user.\n *  get the permission scheme associated with the project or assign different permission scheme to the project.\n *  get details of a project's issue security scheme.\n\nSee [Managing project permissions](https://confluence.atlassian.com/x/yodKLg) for more information about permission schemes."
				},
				{
					"name": "Project Properties",
					"value": "Project Properties",
					"description": "This resource represents [project](#api-group-Projects) properties, which provides for storing custom data against a project. Use it to get, create, and delete project properties as well as get a list of property keys for a project. Project properties are a type of [entity property](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/)."
				},
				{
					"name": "Project Roles",
					"value": "Project Roles",
					"description": "This resource represents the roles that users can play in projects. Use this resource to get, create, update, and delete project roles."
				},
				{
					"name": "Project Role Actors",
					"value": "Project Role Actors",
					"description": "This resource represents the users assigned to [project roles](#api-group-Issue-comments). Use it to get, add, and remove default users from project roles. Also use it to add and remove users from a project role associated with a project."
				},
				{
					"name": "Project Types",
					"value": "Project Types",
					"description": "This resource represents project types. Use it to obtain a list of all project types, a list of project types accessible to the calling user, and details of a project type."
				},
				{
					"name": "Project Versions",
					"value": "Project Versions",
					"description": "This resource represents project versions. Use it to get, get lists of, create, update, move, merge, and delete project versions. This resource also provides counts of issues by version."
				},
				{
					"name": "Screen Tabs",
					"value": "Screen Tabs",
					"description": "This resource represents the screen tabs used to record issue details. Use it to get, create, update, move, and delete screen tabs."
				},
				{
					"name": "Screen Tab Fields",
					"value": "Screen Tab Fields",
					"description": "This resource represents the screen tab fields used to record issue details. Use it to get, add, move, and remove fields from screen tabs."
				},
				{
					"name": "Screen Schemes",
					"value": "Screen Schemes",
					"description": "This resource represents screen schemes in classic projects. Use it to get, create, update, and delete screen schemes."
				},
				{
					"name": "Server Info",
					"value": "Server Info",
					"description": "This resource provides information about the Jira instance."
				},
				{
					"name": "Status",
					"value": "Status",
					"description": "This resource represents statuses. Use it to search, get, create, delete, and change statuses."
				},
				{
					"name": "Tasks",
					"value": "Tasks",
					"description": "This resource represents a [long-running asynchronous tasks](#async-operations). Use it to obtain details about the progress of a long-running task or cancel a long-running task."
				},
				{
					"name": "Users",
					"value": "Users",
					"description": "This resource represent users. Use it to:\n\n *  get, get a list of, create, and delete users.\n *  get, set, and reset a user's default issue table columns.\n *  get a list of the groups the user belongs to.\n *  get a list of user account IDs for a list of usernames or user keys."
				},
				{
					"name": "User Properties",
					"value": "User Properties",
					"description": "This resource represents [user](#api-group-Users) properties and provides for storing custom data against a user. Use it to get, create, and delete user properties as well as get a list of property keys for a user. This resourse is designed for integrations and apps to store per-user data and settings. This enables data used to customized the user experience to be kept in the Jira Cloud instance's database. User properties are a type of [entity property](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).\n\nThis resource does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira."
				},
				{
					"name": "User Search",
					"value": "User Search",
					"description": "This resource represents various ways to search for and find users. Use it to obtain list of users including users assignable to projects and issues, users with permissions, user lists for pickup fields, and user lists generated using structured queries. Note that the operations in this resource only return users found within the first 1000 users."
				},
				{
					"name": "Webhooks",
					"value": "Webhooks",
					"description": "This resource represents webhooks. Webhooks are calls sent to a URL when an event occurs in Jira for issues specified by a JQL query. Only Connect and OAuth 2.0 apps can register and manage webhooks. For more information, see [Webhooks](https://developer.atlassian.com/cloud/jira/platform/webhooks/#registering-a-webhook-via-the-jira-rest-api-for-connect-apps)."
				},
				{
					"name": "Workflows",
					"value": "Workflows",
					"description": "This resource represents workflows. Use it to:\n\n *  get workflows.\n *  create workflows.\n *  delete inactive workflows."
				},
				{
					"name": "Workflow Transition Rules",
					"value": "Workflow Transition Rules",
					"description": "This resource represents workflow transition rules. Workflow transition rules define a Connect app routine, such as a [workflow post functions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-post-function/) that is executed in association with the workflow. Use it to read and modify configuration of workflow transition rules."
				},
				{
					"name": "Workflow Schemes",
					"value": "Workflow Schemes",
					"description": "This resource represents workflow schemes. Use it to manage workflow schemes and the workflow scheme's workflows and issue types.\n\nA workflow scheme maps issue types to workflows. A workflow scheme can be associated with one or more projects, which enables the projects to use the workflow-issue type mappings.\n\nActive workflow schemes (workflow schemes that are used by projects) cannot be edited. When an active workflow scheme is edited, a draft copy of the scheme is created. The draft workflow scheme is then be edited and published (replacing the active scheme).\n\nSee [Configuring workflow schemes](https://confluence.atlassian.com/x/tohKLg) for more information."
				},
				{
					"name": "Workflow Scheme Project Associations",
					"value": "Workflow Scheme Project Associations",
					"description": "This resource represents the associations between workflow schemes and projects.\n\nFor more information, see [Managing your workflows](https://confluence.atlassian.com/x/q4hKLg)."
				},
				{
					"name": "Workflow Scheme Drafts",
					"value": "Workflow Scheme Drafts",
					"description": "This resource represents draft workflow schemes. Use it to manage drafts of workflow schemes.\n\nA workflow scheme maps issue types to workflows. A workflow scheme can be associated with one or more projects, which enables the projects to use the workflow-issue type mappings.\n\nActive workflow schemes (workflow schemes that are used by projects) cannot be edited. Editing an active workflow scheme creates a draft copy of the scheme. The draft workflow scheme can then be edited and published (replacing the active scheme).\n\nSee [Configuring workflow schemes](https://confluence.atlassian.com/x/tohKLg) for more information."
				},
				{
					"name": "Workflow Statuses",
					"value": "Workflow Statuses",
					"description": "This resource represents issue workflow statuses. Use it to obtain a list of all statuses associated with workflows and the details of a status."
				},
				{
					"name": "Workflow Status Categories",
					"value": "Workflow Status Categories",
					"description": "This resource represents status categories. Use it to obtain a list of all status categories and the details of a category. Status categories provided a mechanism for categorizing [statuses](#api-group-Workflow-statuses)."
				},
				{
					"name": "Workflow Transition Properties",
					"value": "Workflow Transition Properties",
					"description": "This resource represents workflow transition properties, which provides for storing custom data against a workflow transition. Use it to get, create, and delete workflow transition properties as well as get a list of property keys for a workflow transition. Workflow transition properties are a type of [entity property](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/)."
				},
				{
					"name": "App Properties",
					"value": "App Properties",
					"description": "This resource represents app properties. Use it to store arbitrary data for your\n[Connect app](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps)."
				},
				{
					"name": "Dynamic Modules",
					"value": "Dynamic Modules",
					"description": "This resource represents [modules registered dynamically](https://developer.atlassian.com/cloud/jira/platform/dynamic-modules/)\nby [Connect apps](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps)."
				},
				{
					"name": "App Migration",
					"value": "App Migration",
					"description": "This resource supports [app migrations](https://developer.atlassian.com/platform/app-migration/). Use it to:\n- [to request migrated workflow rules details](https://developer.atlassian.com/platform/app-migration/tutorials/migration-app-workflow-rules/).\n- [perform bulk updates of entity properties](https://developer.atlassian.com/platform/app-migration/tutorials/entity-properties-bulk-api/).\n- [perform bulk updates of issue custom field values](https://developer.atlassian.com/platform/app-migration/tutorials/migrating-app-custom-fields/)."
				},
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...announcementBannerDescription,
		...applicationRolesDescription,
		...auditRecordsDescription,
		...avatarsDescription,
		...dashboardsDescription,
		...filtersDescription,
		...filterSharingDescription,
		...groupAndUserPickerDescription,
		...groupsDescription,
		...instanceInformationDescription,
		...issuesDescription,
		...issueAttachmentsDescription,
		...issueCommentsDescription,
		...issueCommentPropertiesDescription,
		...issueFieldsDescription,
		...issueFieldConfigurationsDescription,
		...issueCustomFieldContextsDescription,
		...issueCustomFieldOptionsDescription,
		...issueCustomFieldOptionsAppsDescription,
		...issueCustomFieldValuesAppsDescription,
		...issueCustomFieldConfigurationAppsDescription,
		...issueLinksDescription,
		...issueLinkTypesDescription,
		...issuePropertiesDescription,
		...issueRemoteLinksDescription,
		...issueSearchDescription,
		...issueSecurityLevelDescription,
		...issueSecuritySchemesDescription,
		...issueTypesDescription,
		...issueTypeSchemesDescription,
		...issueTypeScreenSchemesDescription,
		...issueTypePropertiesDescription,
		...issueVotesDescription,
		...issueWatchersDescription,
		...issueWorklogsDescription,
		...issueWorklogPropertiesDescription,
		...jiraExpressionsDescription,
		...jiraSettingsDescription,
		...jqlDescription,
		...labelsDescription,
		...projectComponentsDescription,
		...screensDescription,
		...timeTrackingDescription,
		...uiModificationsAppsDescription,
		...issueNavigatorSettingsDescription,
		...issueNotificationSchemesDescription,
		...issuePrioritiesDescription,
		...issueResolutionsDescription,
		...licenseMetricsDescription,
		...myselfDescription,
		...permissionsDescription,
		...permissionSchemesDescription,
		...projectsDescription,
		...projectAvatarsDescription,
		...projectCategoriesDescription,
		...projectEmailDescription,
		...projectFeaturesDescription,
		...projectKeyAndNameValidationDescription,
		...projectPermissionSchemesDescription,
		...projectPropertiesDescription,
		...projectRolesDescription,
		...projectRoleActorsDescription,
		...projectTypesDescription,
		...projectVersionsDescription,
		...screenTabsDescription,
		...screenTabFieldsDescription,
		...screenSchemesDescription,
		...serverInfoDescription,
		...statusDescription,
		...tasksDescription,
		...usersDescription,
		...userPropertiesDescription,
		...userSearchDescription,
		...webhooksDescription,
		...workflowsDescription,
		...workflowTransitionRulesDescription,
		...workflowSchemesDescription,
		...workflowSchemeProjectAssociationsDescription,
		...workflowSchemeDraftsDescription,
		...workflowStatusesDescription,
		...workflowStatusCategoriesDescription,
		...workflowTransitionPropertiesDescription,
		...appPropertiesDescription,
		...dynamicModulesDescription,
		...appMigrationDescription,
		...defaultDescription
                ],
        };
}
