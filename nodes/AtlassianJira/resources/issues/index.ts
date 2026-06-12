import type { INodeProperties } from 'n8n-workflow';

export const issuesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					]
				}
			},
			"options": [
				{
					"name": "Get Events",
					"value": "Get Events",
					"action": "Get events",
					"description": "Returns all issue events.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/events"
						}
					}
				},
				{
					"name": "Create Issue",
					"value": "Create Issue",
					"action": "Create issue",
					"description": "Creates an issue or, where the option to create subtasks is enabled in Jira, a subtask. A transition may be applied, to move the issue or subtask to a workflow step other than the default start step, and issue properties set.\n\nThe content of the issue or subtask is defined using `update` and `fields`. The fields that can be set in the issue or subtask are determined using the [ Get create issue metadata](#api-rest-api-3-issue-createmeta-get). These are the same fields that appear on the issue's create screen. Note that the `description`, `environment`, and any `textarea` type custom fields (multi-line text fields) take Atlassian Document Format content. Single line custom fields (`textfield`) accept a string and don't handle Atlassian Document Format content.\n\nCreating a subtask differs from creating an issue as follows:\n\n *  `issueType` must be set to a subtask issue type (use [ Get create issue metadata](#api-rest-api-3-issue-createmeta-get) to find subtask issue types).\n *  `parent` must contain the ID or key of the parent issue.\n\nIn a next-gen project any issue may be made a child providing that the parent and child are members of the same project.\n\n**[Permissions](#permissions) required:** *Browse projects* and *Create issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project in which the issue or subtask is created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issue"
						}
					}
				},
				{
					"name": "Create Issues",
					"value": "Create Issues",
					"action": "Bulk create issue",
					"description": "Creates upto **50** issues and, where the option to create subtasks is enabled in Jira, subtasks. Transitions may be applied, to move the issues or subtasks to a workflow step other than the default start step, and issue properties set.\n\nThe content of each issue or subtask is defined using `update` and `fields`. The fields that can be set in the issue or subtask are determined using the [ Get create issue metadata](#api-rest-api-3-issue-createmeta-get). These are the same fields that appear on the issues' create screens. Note that the `description`, `environment`, and any `textarea` type custom fields (multi-line text fields) take Atlassian Document Format content. Single line custom fields (`textfield`) accept a string and don't handle Atlassian Document Format content.\n\nCreating a subtask differs from creating an issue as follows:\n\n *  `issueType` must be set to a subtask issue type (use [ Get create issue metadata](#api-rest-api-3-issue-createmeta-get) to find subtask issue types).\n *  `parent` the must contain the ID or key of the parent issue.\n\n**[Permissions](#permissions) required:** *Browse projects* and *Create issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project in which each issue or subtask is created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issue/bulk"
						}
					}
				},
				{
					"name": "Get Create Issue Meta",
					"value": "Get Create Issue Meta",
					"action": "Get create issue metadata",
					"description": "Returns details of projects, issue types within projects, and, when requested, the create screen fields for each issue type for the user. Use the information to populate the requests in [ Create issue](#api-rest-api-3-issue-post) and [Create issues](#api-rest-api-3-issue-bulk-post).\n\nThe request can be restricted to specific projects or issue types using the query parameters. The response will contain information for the valid projects, issue types, or project and issue type combinations requested. Note that invalid project, issue type, or project and issue type combinations do not generate errors.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Create issues* [project permission](https://confluence.atlassian.com/x/yodKLg) in the requested projects.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/createmeta"
						}
					}
				},
				{
					"name": "Delete Issue",
					"value": "Delete Issue",
					"action": "Delete issue",
					"description": "Deletes an issue.\n\nAn issue cannot be deleted if it has one or more subtasks. To delete an issue with subtasks, set `deleteSubtasks`. This causes the issue's subtasks to be deleted with the issue.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Delete issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}"
						}
					}
				},
				{
					"name": "Get Issue",
					"value": "Get Issue",
					"action": "Get issue",
					"description": "Returns the details for an issue.\n\nThe issue is identified by its ID or key, however, if the identifier doesn't match an issue, a case-insensitive search and check for moved issues is performed. If a matching issue is found its details are returned, a 302 or other redirect is **not** returned. The issue key returned in the response is the key of the issue found.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}"
						}
					}
				},
				{
					"name": "Edit Issue",
					"value": "Edit Issue",
					"action": "Edit issue",
					"description": "Edits an issue. A transition may be applied and issue properties updated as part of the edit.\n\nThe edits to the issue's fields are defined using `update` and `fields`. The fields that can be edited are determined using [ Get edit issue metadata](#api-rest-api-3-issue-issueIdOrKey-editmeta-get).\n\nThe parent field may be set by key or ID. For standard issue types, the parent may be removed by setting `update.parent.set.none` to *true*. Note that the `description`, `environment`, and any `textarea` type custom fields (multi-line text fields) take Atlassian Document Format content. Single line custom fields (`textfield`) accept a string and don't handle Atlassian Document Format content.\n\nConnect apps having an app user with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), can override the screen security configuration using `overrideScreenSecurity` and `overrideEditableFlag`.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Edit issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}"
						}
					}
				},
				{
					"name": "Assign Issue",
					"value": "Assign Issue",
					"action": "Assign issue",
					"description": "Assigns an issue to a user. Use this operation when the calling user does not have the *Edit Issues* permission but has the *Assign issue* permission for the project that the issue is in.\n\nIf `name` or `accountId` is set to:\n\n *  `\"-1\"`, the issue is assigned to the default assignee for the project.\n *  `null`, the issue is set to unassigned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse Projects* and *Assign Issues* [ project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/assignee"
						}
					}
				},
				{
					"name": "Get Change Logs",
					"value": "Get Change Logs",
					"action": "Get changelogs",
					"description": "Returns a [paginated](#pagination) list of all changelogs for an issue sorted by date, starting from the oldest.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/changelog"
						}
					}
				},
				{
					"name": "Get Change Logs By Ids",
					"value": "Get Change Logs By Ids",
					"action": "Get changelogs by IDs",
					"description": "Returns changelogs for an issue specified by a list of changelog IDs.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/changelog/list"
						}
					}
				},
				{
					"name": "Get Edit Issue Meta",
					"value": "Get Edit Issue Meta",
					"action": "Get edit issue metadata",
					"description": "Returns the edit screen fields for an issue that are visible to and editable by the user. Use the information to populate the requests in [Edit issue](#api-rest-api-3-issue-issueIdOrKey-put).\n\nThis endpoint will check for these conditions:\n\n1.  Field is available on a field screen - through screen, screen scheme, issue type screen scheme, and issue type scheme configuration. `overrideScreenSecurity=true` skips this condition.\n2.  Field is visible in the [field configuration](https://support.atlassian.com/jira-cloud-administration/docs/change-a-field-configuration/). `overrideScreenSecurity=true` skips this condition.\n3.  Field is shown on the issue: each field has different conditions here. For example: Attachment field only shows if attachments are enabled. Assignee only shows if user has permissions to assign the issue.\n4.  If a field is custom then it must have valid custom field context, applicable for its project and issue type. All system fields are assumed to have context in all projects and all issue types.\n5.  Issue has a project, issue type, and status defined.\n6.  Issue is assigned to a valid workflow, and the current status has assigned a workflow step. `overrideEditableFlag=true` skips this condition.\n7.  The current workflow step is editable. This is true by default, but [can be disabled by setting](https://support.atlassian.com/jira-cloud-administration/docs/use-workflow-properties/) the `jira.issue.editable` property to `false`. `overrideEditableFlag=true` skips this condition.\n8.  User has [Edit issues permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/).\n9.  Workflow permissions allow editing a field. This is true by default but [can be modified](https://support.atlassian.com/jira-cloud-administration/docs/use-workflow-properties/) using `jira.permission.*` workflow properties.\n\nFields hidden using [Issue layout settings page](https://support.atlassian.com/jira-software-cloud/docs/configure-field-layout-in-the-issue-view/) remain editable.\n\nConnect apps having an app user with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), can return additional details using:\n\n *  `overrideScreenSecurity` When this flag is `true`, then this endpoint skips checking if fields are available through screens, and field configuration (conditions 1. and 2. from the list above).\n *  `overrideEditableFlag` When this flag is `true`, then this endpoint skips checking if workflow is present and if the current step is editable (conditions 6. and 7. from the list above).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n\nNote: For any fields to be editable the user must have the *Edit issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the issue.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/editmeta"
						}
					}
				},
				{
					"name": "Notify",
					"value": "Notify",
					"action": "Send notification for issue",
					"description": "Creates an email notification for an issue and adds it to the mail queue.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/notify"
						}
					}
				},
				{
					"name": "Get Transitions",
					"value": "Get Transitions",
					"action": "Get transitions",
					"description": "Returns either all transitions or a transition that can be performed by the user on an issue, based on the issue's status.\n\nNote, if a request is made for a transition that does not exist or cannot be performed on the issue, given its status, the response will return any empty transitions list.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required: A list or transition is returned only when the user has:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n\nHowever, if the user does not have the *Transition issues* [ project permission](https://confluence.atlassian.com/x/yodKLg) the response will not list any transitions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/transitions"
						}
					}
				},
				{
					"name": "Do Transition",
					"value": "Do Transition",
					"action": "Transition issue",
					"description": "Performs an issue transition and, if the transition has a screen, updates the fields from the transition screen.\n\nsortByCategory To update the fields on the transition screen, specify the fields in the `fields` or `update` parameters in the request body. Get details about the fields using [ Get transitions](#api-rest-api-3-issue-issueIdOrKey-transitions-get) with the `transitions.fields` expand.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Transition issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/transitions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/events",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Events"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Events"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issue",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Create Issue"
					]
				}
			}
		},
		{
			"displayName": "Update History",
			"name": "updateHistory",
			"description": "Whether the project in which the issue is created is added to the user's **Recently viewed** project list, as shown under **Projects** in Jira. When provided, the issue type and request type are added to the user's history for a project. These values are then used to provide defaults on the issue create screen.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateHistory",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Create Issue"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"type": "json",
			"default": "{}",
			"description": "List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.",
			"routing": {
				"send": {
					"property": "fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Create Issue"
					]
				}
			}
		},
		{
			"displayName": "History Metadata",
			"name": "historyMetadata",
			"type": "json",
			"default": "{\n  \"actor\": {},\n  \"cause\": {},\n  \"generator\": {}\n}",
			"description": "Details of issue history metadata.",
			"routing": {
				"send": {
					"property": "historyMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Create Issue"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Details of issue properties to be add or update.",
			"routing": {
				"send": {
					"property": "properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Create Issue"
					]
				}
			}
		},
		{
			"displayName": "Transition",
			"name": "transition",
			"type": "json",
			"default": "{\n  \"to\": {\n    \"statusCategory\": {}\n  }\n}",
			"description": "Details of an issue transition.",
			"routing": {
				"send": {
					"property": "transition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Create Issue"
					]
				}
			}
		},
		{
			"displayName": "Update",
			"name": "update",
			"type": "json",
			"default": "{}",
			"description": "A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.",
			"routing": {
				"send": {
					"property": "update",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Create Issue"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Create Issue"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issue/bulk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Create Issues"
					]
				}
			}
		},
		{
			"displayName": "Issue Updates",
			"name": "issueUpdates",
			"type": "json",
			"default": "[\n  {\n    \"historyMetadata\": {\n      \"actor\": {},\n      \"cause\": {},\n      \"generator\": {}\n    },\n    \"properties\": [\n      {}\n    ],\n    \"transition\": {\n      \"to\": {\n        \"statusCategory\": {}\n      }\n    }\n  }\n]",
			"routing": {
				"send": {
					"property": "issueUpdates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Create Issues"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Create Issues"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issue/createmeta",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Create Issue Meta"
					]
				}
			}
		},
		{
			"displayName": "Project Ids",
			"name": "projectIds",
			"description": "List of project IDs. This parameter accepts a comma-separated list. Multiple project IDs can also be provided using an ampersand-separated list. For example, `projectIds=10000,10001&projectIds=10020,10021`. This parameter may be provided with `projectKeys`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "projectIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Create Issue Meta"
					]
				}
			}
		},
		{
			"displayName": "Project Keys",
			"name": "projectKeys",
			"description": "List of project keys. This parameter accepts a comma-separated list. Multiple project keys can also be provided using an ampersand-separated list. For example, `projectKeys=proj1,proj2&projectKeys=proj3`. This parameter may be provided with `projectIds`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "projectKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Create Issue Meta"
					]
				}
			}
		},
		{
			"displayName": "Issuetype Ids",
			"name": "issuetypeIds",
			"description": "List of issue type IDs. This parameter accepts a comma-separated list. Multiple issue type IDs can also be provided using an ampersand-separated list. For example, `issuetypeIds=10000,10001&issuetypeIds=10020,10021`. This parameter may be provided with `issuetypeNames`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "issuetypeIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Create Issue Meta"
					]
				}
			}
		},
		{
			"displayName": "Issuetype Names",
			"name": "issuetypeNames",
			"description": "List of issue type names. This parameter accepts a comma-separated list. Multiple issue type names can also be provided using an ampersand-separated list. For example, `issuetypeNames=name1,name2&issuetypeNames=name3`. This parameter may be provided with `issuetypeIds`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "issuetypeNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Create Issue Meta"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about issue metadata in the response. This parameter accepts `projects.issuetypes.fields`, which returns information about the fields in the issue creation screen for each issue type. Fields hidden from the screen are not returned. Use the information to populate the `fields` and `update` fields in [Create issue](#api-rest-api-3-issue-post) and [Create issues](#api-rest-api-3-issue-bulk-post).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Create Issue Meta"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Create Issue Meta"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/issue/{issueIdOrKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Delete Issue"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Delete Issue"
					]
				}
			}
		},
		{
			"displayName": "Delete Subtasks",
			"name": "deleteSubtasks",
			"description": "Whether the issue's subtasks are deleted when the issue is deleted.",
			"default": "false",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "deleteSubtasks",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Delete Issue"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Delete Issue"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issue/{issueIdOrKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Issue"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Issue"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "A list of fields to return for the issue. This parameter accepts a comma-separated list. Use it to retrieve a subset of fields. Allowed values:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nExamples:\n\n *  `summary,comment` Returns only the summary and comments fields.\n *  `-description` Returns all (default) fields except description.\n *  `*navigable,-comment` Returns all navigable fields except comment.\n\nThis parameter may be specified multiple times. For example, `fields=field1,field2& fields=field3`.\n\nNote: All fields are returned by default. This differs from [Search for issues using JQL (GET)](#api-rest-api-3-search-get) and [Search for issues using JQL (POST)](#api-rest-api-3-search-post) where the default is all navigable fields.",
			"default": "[\n  \"*all\"\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Issue"
					]
				}
			}
		},
		{
			"displayName": "Fields By Keys",
			"name": "fieldsByKeys",
			"description": "Whether fields in `fields` are referenced by keys rather than IDs. This parameter is useful where fields have been added by a connect app and a field's key may differ from its ID.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "fieldsByKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Issue"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about the issues in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Returns a JSON array for each version of a field's value, with the highest number representing the most recent version. Note: When included in the request, the `fields` parameter is ignored.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Issue"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"description": "A list of issue properties to return for the issue. This parameter accepts a comma-separated list. Allowed values:\n\n *  `*all` Returns all issue properties.\n *  Any issue property key, prefixed with a minus to exclude.\n\nExamples:\n\n *  `*all` Returns all properties.\n *  `*all,-prop1` Returns all properties except `prop1`.\n *  `prop1,prop2` Returns `prop1` and `prop2` properties.\n\nThis parameter may be specified multiple times. For example, `properties=prop1,prop2& properties=prop3`.",
			"default": "[\n  \"null\"\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "properties",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Issue"
					]
				}
			}
		},
		{
			"displayName": "Update History",
			"name": "updateHistory",
			"description": "Whether the project in which the issue is created is added to the user's **Recently viewed** project list, as shown under **Projects** in Jira. This also populates the [JQL issues search](#api-rest-api-3-search-get) `lastViewed` field.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateHistory",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Issue"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Issue"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issue/{issueIdOrKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Edit Issue"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Edit Issue"
					]
				}
			}
		},
		{
			"displayName": "Notify Users",
			"name": "notifyUsers",
			"description": "Whether a notification email about the issue update is sent to all watchers. To disable the notification, administer Jira or administer project permissions are required. If the user doesn't have the necessary permission the request is ignored.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "notifyUsers",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Edit Issue"
					]
				}
			}
		},
		{
			"displayName": "Override Screen Security",
			"name": "overrideScreenSecurity",
			"description": "Whether screen security is overridden to enable hidden fields to be edited. Available to Connect app users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideScreenSecurity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Edit Issue"
					]
				}
			}
		},
		{
			"displayName": "Override Editable Flag",
			"name": "overrideEditableFlag",
			"description": "Whether screen security is overridden to enable uneditable fields to be edited. Available to Connect app users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideEditableFlag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Edit Issue"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"type": "json",
			"default": "{}",
			"description": "List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.",
			"routing": {
				"send": {
					"property": "fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Edit Issue"
					]
				}
			}
		},
		{
			"displayName": "History Metadata",
			"name": "historyMetadata",
			"type": "json",
			"default": "{\n  \"actor\": {},\n  \"cause\": {},\n  \"generator\": {}\n}",
			"description": "Details of issue history metadata.",
			"routing": {
				"send": {
					"property": "historyMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Edit Issue"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Details of issue properties to be add or update.",
			"routing": {
				"send": {
					"property": "properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Edit Issue"
					]
				}
			}
		},
		{
			"displayName": "Transition",
			"name": "transition",
			"type": "json",
			"default": "{\n  \"to\": {\n    \"statusCategory\": {}\n  }\n}",
			"description": "Details of an issue transition.",
			"routing": {
				"send": {
					"property": "transition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Edit Issue"
					]
				}
			}
		},
		{
			"displayName": "Update",
			"name": "update",
			"type": "json",
			"default": "{}",
			"description": "A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.",
			"routing": {
				"send": {
					"property": "update",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Edit Issue"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Edit Issue"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issue/{issueIdOrKey}/assignee",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue to be assigned.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"type": "string",
			"default": "",
			"description": "The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required in requests.",
			"routing": {
				"send": {
					"property": "accountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Account Type",
			"name": "accountType",
			"type": "options",
			"default": "atlassian",
			"description": "The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk",
			"options": [
				{
					"name": "Atlassian",
					"value": "atlassian"
				},
				{
					"name": "App",
					"value": "app"
				},
				{
					"name": "Customer",
					"value": "customer"
				},
				{
					"name": "Unknown",
					"value": "unknown"
				}
			],
			"routing": {
				"send": {
					"property": "accountType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Active",
			"name": "active",
			"type": "boolean",
			"default": true,
			"description": "Whether the user is active.",
			"routing": {
				"send": {
					"property": "active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Application Roles",
			"name": "applicationRoles",
			"type": "json",
			"default": "{\n  \"items\": [\n    {\n      \"defaultGroups\": [\n        null\n      ],\n      \"defaultGroupsDetails\": [\n        {}\n      ],\n      \"groupDetails\": [\n        {}\n      ],\n      \"groups\": [\n        null\n      ]\n    }\n  ],\n  \"pagingCallback\": {}\n}",
			"routing": {
				"send": {
					"property": "applicationRoles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Avatar Urls",
			"name": "avatarUrls",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "avatarUrls",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Email Address",
			"name": "emailAddress",
			"type": "string",
			"default": "",
			"description": "The email address of the user. Depending on the user’s privacy setting, this may be returned as null.",
			"routing": {
				"send": {
					"property": "emailAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"type": "string",
			"default": "",
			"description": "Expand options that include additional user details in the response.",
			"routing": {
				"send": {
					"property": "expand",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Groups",
			"name": "groups",
			"type": "json",
			"default": "{\n  \"items\": [\n    {}\n  ],\n  \"pagingCallback\": {}\n}",
			"routing": {
				"send": {
					"property": "groups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "",
			"description": "This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"routing": {
				"send": {
					"property": "key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"type": "string",
			"default": "",
			"description": "The locale of the user. Depending on the user’s privacy setting, this may be returned as null.",
			"routing": {
				"send": {
					"property": "locale",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"description": "The URL of the user.",
			"routing": {
				"send": {
					"property": "self",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Time Zone",
			"name": "timeZone",
			"type": "string",
			"default": "",
			"description": "The time zone specified in the user's profile. Depending on the user’s privacy setting, this may be returned as null.",
			"routing": {
				"send": {
					"property": "timeZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Assign Issue"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issue/{issueIdOrKey}/changelog",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Change Logs"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Change Logs"
					]
				}
			}
		},
		{
			"displayName": "Start At",
			"name": "startAt",
			"description": "The index of the first item to return in a page of results (page offset).",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "startAt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Change Logs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Change Logs"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Change Logs"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issue/{issueIdOrKey}/changelog/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Change Logs By Ids"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Change Logs By Ids"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Changelog Ids",
			"name": "changelogIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of changelog IDs.",
			"routing": {
				"send": {
					"property": "changelogIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Change Logs By Ids"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Change Logs By Ids"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issue/{issueIdOrKey}/editmeta",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Edit Issue Meta"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Edit Issue Meta"
					]
				}
			}
		},
		{
			"displayName": "Override Screen Security",
			"name": "overrideScreenSecurity",
			"description": "Whether hidden fields are returned. Available to Connect app users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideScreenSecurity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Edit Issue Meta"
					]
				}
			}
		},
		{
			"displayName": "Override Editable Flag",
			"name": "overrideEditableFlag",
			"description": "Whether non-editable fields are returned. Available to Connect app users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideEditableFlag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Edit Issue Meta"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Edit Issue Meta"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issue/{issueIdOrKey}/notify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Notify"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "ID or key of the issue that the notification is sent for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Notify"
					]
				}
			}
		},
		{
			"displayName": "HTML Body",
			"name": "htmlBody",
			"type": "string",
			"default": "",
			"description": "The HTML body of the email notification for the issue.",
			"routing": {
				"send": {
					"property": "htmlBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Notify"
					]
				}
			}
		},
		{
			"displayName": "Restrict",
			"name": "restrict",
			"type": "json",
			"default": "{\n  \"groupIds\": [\n    null\n  ],\n  \"groups\": [\n    {}\n  ],\n  \"permissions\": [\n    {}\n  ]\n}",
			"description": "Details of the group membership or permissions needed to receive the notification.",
			"routing": {
				"send": {
					"property": "restrict",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Notify"
					]
				}
			}
		},
		{
			"displayName": "Subject",
			"name": "subject",
			"type": "string",
			"default": "",
			"description": "The subject of the email notification for the issue. If this is not specified, then the subject is set to the issue key and summary.",
			"routing": {
				"send": {
					"property": "subject",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Notify"
					]
				}
			}
		},
		{
			"displayName": "Text Body",
			"name": "textBody",
			"type": "string",
			"default": "",
			"description": "The plain text body of the email notification for the issue.",
			"routing": {
				"send": {
					"property": "textBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Notify"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"type": "json",
			"default": "{\n  \"groupIds\": [\n    null\n  ],\n  \"groups\": [\n    {}\n  ],\n  \"users\": [\n    {\n      \"avatarUrls\": {}\n    }\n  ]\n}",
			"description": "Details of the users and groups to receive the notification.",
			"routing": {
				"send": {
					"property": "to",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Notify"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Notify"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issue/{issueIdOrKey}/transitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Transitions"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Transitions"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about transitions in the response. This parameter accepts `transitions.fields`, which returns information about the fields in the transition screen for each transition. Fields hidden from the screen are not returned. Use this information to populate the `fields` and `update` fields in [Transition issue](#api-rest-api-3-issue-issueIdOrKey-transitions-post).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Transitions"
					]
				}
			}
		},
		{
			"displayName": "Transition ID",
			"name": "transitionId",
			"description": "The ID of the transition.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "transitionId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Transitions"
					]
				}
			}
		},
		{
			"displayName": "Skip Remote Only Condition",
			"name": "skipRemoteOnlyCondition",
			"description": "Whether transitions with the condition *Hide From User Condition* are included in the response.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "skipRemoteOnlyCondition",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Transitions"
					]
				}
			}
		},
		{
			"displayName": "Include Unavailable Transitions",
			"name": "includeUnavailableTransitions",
			"description": "Whether details of transitions that fail a condition are included in the response",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeUnavailableTransitions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Transitions"
					]
				}
			}
		},
		{
			"displayName": "Sort By Ops Bar And Status",
			"name": "sortByOpsBarAndStatus",
			"description": "Whether the transitions are sorted by ops-bar sequence value first then category order (Todo, In Progress, Done) or only by ops-bar sequence value.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "sortByOpsBarAndStatus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Transitions"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Get Transitions"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issue/{issueIdOrKey}/transitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Do Transition"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Do Transition"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"type": "json",
			"default": "{}",
			"description": "List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.",
			"routing": {
				"send": {
					"property": "fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Do Transition"
					]
				}
			}
		},
		{
			"displayName": "History Metadata",
			"name": "historyMetadata",
			"type": "json",
			"default": "{\n  \"actor\": {},\n  \"cause\": {},\n  \"generator\": {}\n}",
			"description": "Details of issue history metadata.",
			"routing": {
				"send": {
					"property": "historyMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Do Transition"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Details of issue properties to be add or update.",
			"routing": {
				"send": {
					"property": "properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Do Transition"
					]
				}
			}
		},
		{
			"displayName": "Transition",
			"name": "transition",
			"type": "json",
			"default": "{\n  \"to\": {\n    \"statusCategory\": {}\n  }\n}",
			"description": "Details of an issue transition.",
			"routing": {
				"send": {
					"property": "transition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Do Transition"
					]
				}
			}
		},
		{
			"displayName": "Update",
			"name": "update",
			"type": "json",
			"default": "{}",
			"description": "A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.",
			"routing": {
				"send": {
					"property": "update",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Do Transition"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "You can access this resource via basic auth.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issues"
					],
					"operation": [
						"Do Transition"
					]
				}
			}
		},
];
