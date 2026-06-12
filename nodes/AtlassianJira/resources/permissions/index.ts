import type { INodeProperties } from 'n8n-workflow';

export const permissionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					]
				}
			},
			"options": [
				{
					"name": "Get My Permissions",
					"value": "Get My Permissions",
					"action": "Get my permissions",
					"description": "Returns a list of permissions indicating which permissions the user has. Details of the user's permissions can be obtained in a global, project, issue or comment context.\n\nThe user is reported as having a project permission:\n\n *  in the global context, if the user has the project permission in any project.\n *  for a project, where the project permission is determined using issue data, if the user meets the permission's criteria for any issue in the project. Otherwise, if the user has the project permission in the project.\n *  for an issue, where a project permission is determined using issue data, if the user has the permission in the issue. Otherwise, if the user has the project permission in the project containing the issue.\n *  for a comment, where the user has both the permission to browse the comment and the project permission for the comment's parent issue. Only the BROWSE\\_PROJECTS permission is supported. If a `commentId` is provided whose `permissions` does not equal BROWSE\\_PROJECTS, a 400 error will be returned.\n\nThis means that users may be shown as having an issue permission (such as EDIT\\_ISSUES) in the global context or a project context but may not have the permission for any or all issues. For example, if Reporters have the EDIT\\_ISSUES permission a user would be shown as having this permission in the global context or the context of a project, because any user can be a reporter. However, if they are not the user who reported the issue queried they would not have EDIT\\_ISSUES permission for that issue.\n\nGlobal permissions are unaffected by context.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/mypermissions"
						}
					}
				},
				{
					"name": "Get All Permissions",
					"value": "Get All Permissions",
					"action": "Get all permissions",
					"description": "Returns all permissions, including:\n\n *  global permissions.\n *  project permissions.\n *  global permissions added by plugins.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/permissions"
						}
					}
				},
				{
					"name": "Get Bulk Permissions",
					"value": "Get Bulk Permissions",
					"action": "Get bulk permissions",
					"description": "Returns:\n\n *  for a list of global permissions, the global permissions granted to a user.\n *  for a list of project permissions and lists of projects and issues, for each project permission a list of the projects and issues a user can access or manipulate.\n\nIf no account ID is provided, the operation returns details for the logged in user.\n\nNote that:\n\n *  Invalid project and issue IDs are ignored.\n *  A maximum of 1000 projects and 1000 issues can be checked.\n *  Null values in `globalPermissions`, `projectPermissions`, `projectPermissions.projects`, and `projectPermissions.issues` are ignored.\n *  Empty strings in `projectPermissions.permissions` are ignored.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) to check the permissions for other users, otherwise none. However, Connect apps can make a call from the app server to the product to obtain permission details for any user, without admin permission. This Connect app ability doesn't apply to calls made using AP.request() in a browser.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/permissions/check"
						}
					}
				},
				{
					"name": "Get Permitted Projects",
					"value": "Get Permitted Projects",
					"action": "Get permitted projects",
					"description": "Returns all the projects where the user is granted a list of project permissions.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/permissions/project"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/mypermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get My Permissions"
					]
				}
			}
		},
		{
			"displayName": "Project Key",
			"name": "projectKey",
			"description": "The key of project. Ignored if `projectId` is provided.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "projectKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get My Permissions"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"description": "The ID of project.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "projectId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get My Permissions"
					]
				}
			}
		},
		{
			"displayName": "Issue Key",
			"name": "issueKey",
			"description": "The key of the issue. Ignored if `issueId` is provided.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "issueKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get My Permissions"
					]
				}
			}
		},
		{
			"displayName": "Issue ID",
			"name": "issueId",
			"description": "The ID of the issue.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "issueId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get My Permissions"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "permissions",
			"description": "A list of permission keys. (Required) This parameter accepts a comma-separated list. To get the list of available permissions, use [Get all permissions](#api-rest-api-3-permissions-get).",
			"default": "BROWSE_PROJECTS,EDIT_ISSUES",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "permissions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get My Permissions"
					]
				}
			}
		},
		{
			"displayName": "Project Uuid",
			"name": "projectUuid",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "projectUuid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get My Permissions"
					]
				}
			}
		},
		{
			"displayName": "Project Configuration Uuid",
			"name": "projectConfigurationUuid",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "projectConfigurationUuid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get My Permissions"
					]
				}
			}
		},
		{
			"displayName": "Comment ID",
			"name": "commentId",
			"description": "The ID of the comment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "commentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get My Permissions"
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
						"Permissions"
					],
					"operation": [
						"Get My Permissions"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/permissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get All Permissions"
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
						"Permissions"
					],
					"operation": [
						"Get All Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/permissions/check",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get Bulk Permissions"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"type": "string",
			"default": "",
			"description": "The account ID of a user.",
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
						"Permissions"
					],
					"operation": [
						"Get Bulk Permissions"
					]
				}
			}
		},
		{
			"displayName": "Global Permissions",
			"name": "globalPermissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Global permissions to look up.",
			"routing": {
				"send": {
					"property": "globalPermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get Bulk Permissions"
					]
				}
			}
		},
		{
			"displayName": "Project Permissions",
			"name": "projectPermissions",
			"type": "json",
			"default": "[\n  {\n    \"issues\": [\n      null\n    ],\n    \"permissions\": [\n      null\n    ],\n    \"projects\": [\n      null\n    ]\n  }\n]",
			"description": "Project permissions with associated projects and issues to look up.",
			"routing": {
				"send": {
					"property": "projectPermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get Bulk Permissions"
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
						"Permissions"
					],
					"operation": [
						"Get Bulk Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/permissions/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get Permitted Projects"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of permission keys.",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Permissions"
					],
					"operation": [
						"Get Permitted Projects"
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
						"Permissions"
					],
					"operation": [
						"Get Permitted Projects"
					]
				}
			}
		},
];
