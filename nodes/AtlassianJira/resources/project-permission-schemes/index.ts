import type { INodeProperties } from 'n8n-workflow';

export const projectPermissionSchemesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Project Permission Schemes"
					]
				}
			},
			"options": [
				{
					"name": "Get Project Issue Security Scheme",
					"value": "Get Project Issue Security Scheme",
					"action": "Get project issue security scheme",
					"description": "Returns the [issue security scheme](https://confluence.atlassian.com/x/J4lKLg) associated with the project.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or the *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectKeyOrId\"]}}/issuesecuritylevelscheme"
						}
					}
				},
				{
					"name": "Get Assigned Permission Scheme",
					"value": "Get Assigned Permission Scheme",
					"action": "Get assigned permission scheme",
					"description": "Gets the [permission scheme](https://confluence.atlassian.com/x/yodKLg) associated with the project.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectKeyOrId\"]}}/permissionscheme"
						}
					}
				},
				{
					"name": "Assign Permission Scheme",
					"value": "Assign Permission Scheme",
					"action": "Assign permission scheme",
					"description": "Assigns a permission scheme with a project. See [Managing project permissions](https://confluence.atlassian.com/x/yodKLg) for more information about permission schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg)",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/project/{{$parameter[\"projectKeyOrId\"]}}/permissionscheme"
						}
					}
				},
				{
					"name": "Get Security Levels For Project",
					"value": "Get Security Levels For Project",
					"action": "Get project issue security levels",
					"description": "Returns all [issue security](https://confluence.atlassian.com/x/J4lKLg) levels for the project that the user has access to.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [global permission](https://confluence.atlassian.com/x/x4dKLg) for the project, however, issue security levels are only returned for authenticated user with *Set Issue Security* [global permission](https://confluence.atlassian.com/x/x4dKLg) for the project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectKeyOrId\"]}}/securitylevel"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/project/{projectKeyOrId}/issuesecuritylevelscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Permission Schemes"
					],
					"operation": [
						"Get Project Issue Security Scheme"
					]
				}
			}
		},
		{
			"displayName": "Project Key Or ID",
			"name": "projectKeyOrId",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Permission Schemes"
					],
					"operation": [
						"Get Project Issue Security Scheme"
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
						"Project Permission Schemes"
					],
					"operation": [
						"Get Project Issue Security Scheme"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/{projectKeyOrId}/permissionscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Permission Schemes"
					],
					"operation": [
						"Get Assigned Permission Scheme"
					]
				}
			}
		},
		{
			"displayName": "Project Key Or ID",
			"name": "projectKeyOrId",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Permission Schemes"
					],
					"operation": [
						"Get Assigned Permission Scheme"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Note that permissions are included when you specify any value. Expand options include:\n\n *  `all` Returns all expandable information.\n *  `field` Returns information about the custom field granted the permission.\n *  `group` Returns information about the group that is granted the permission.\n *  `permissions` Returns all permission grants for each permission scheme.\n *  `projectRole` Returns information about the project role granted the permission.\n *  `user` Returns information about the user who is granted the permission.",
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
						"Project Permission Schemes"
					],
					"operation": [
						"Get Assigned Permission Scheme"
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
						"Project Permission Schemes"
					],
					"operation": [
						"Get Assigned Permission Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/project/{projectKeyOrId}/permissionscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Permission Schemes"
					],
					"operation": [
						"Assign Permission Scheme"
					]
				}
			}
		},
		{
			"displayName": "Project Key Or ID",
			"name": "projectKeyOrId",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Permission Schemes"
					],
					"operation": [
						"Assign Permission Scheme"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Note that permissions are included when you specify any value. Expand options include:\n\n *  `all` Returns all expandable information.\n *  `field` Returns information about the custom field granted the permission.\n *  `group` Returns information about the group that is granted the permission.\n *  `permissions` Returns all permission grants for each permission scheme.\n *  `projectRole` Returns information about the project role granted the permission.\n *  `user` Returns information about the user who is granted the permission.",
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
						"Project Permission Schemes"
					],
					"operation": [
						"Assign Permission Scheme"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Permission Schemes"
					],
					"operation": [
						"Assign Permission Scheme"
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
						"Project Permission Schemes"
					],
					"operation": [
						"Assign Permission Scheme"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/{projectKeyOrId}/securitylevel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Permission Schemes"
					],
					"operation": [
						"Get Security Levels For Project"
					]
				}
			}
		},
		{
			"displayName": "Project Key Or ID",
			"name": "projectKeyOrId",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Permission Schemes"
					],
					"operation": [
						"Get Security Levels For Project"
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
						"Project Permission Schemes"
					],
					"operation": [
						"Get Security Levels For Project"
					]
				}
			}
		},
];
