import type { INodeProperties } from 'n8n-workflow';

export const projectRoleActorsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					]
				}
			},
			"options": [
				{
					"name": "Delete Actor",
					"value": "Delete Actor",
					"action": "Delete actors from project role",
					"description": "Deletes actors from a project role for the project.\n\nTo remove default actors from the project role, use [Delete default actors from project role](#api-rest-api-3-role-id-actors-delete).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/role/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Add Actor Users",
					"value": "Add Actor Users",
					"action": "Add actors to project role",
					"description": "Adds actors to a project role for the project.\n\nTo replace all actors for the project, use [Set actors for project role](#api-rest-api-3-project-projectIdOrKey-role-id-put).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/role/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Set Actors",
					"value": "Set Actors",
					"action": "Set actors for project role",
					"description": "Sets the actors for a project role for a project, replacing all existing actors.\n\nTo add actors to the project without overwriting the existing list, use [Add actors to project role](#api-rest-api-3-project-projectIdOrKey-role-id-post).\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/role/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Delete Project Role Actors From Role",
					"value": "Delete Project Role Actors From Role",
					"action": "Delete default actors from project role",
					"description": "Deletes the [default actors](#api-rest-api-3-resolution-get) from a project role. You may delete a group or user, but you cannot delete a group and a user in the same request.\n\nChanging a project role's default actors does not affect project role members for projects already created.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/role/{{$parameter[\"id\"]}}/actors"
						}
					}
				},
				{
					"name": "Get Project Role Actors For Role",
					"value": "Get Project Role Actors For Role",
					"action": "Get default actors for project role",
					"description": "Returns the [default actors](#api-rest-api-3-resolution-get) for the project role.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/role/{{$parameter[\"id\"]}}/actors"
						}
					}
				},
				{
					"name": "Add Project Role Actors To Role",
					"value": "Add Project Role Actors To Role",
					"action": "Add default actors to project role",
					"description": "Adds [default actors](#api-rest-api-3-resolution-get) to a role. You may add groups or users, but you cannot add groups and users in the same request.\n\nChanging a project role's default actors does not affect project role members for projects already created.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/role/{{$parameter[\"id\"]}}/actors"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /rest/api/3/project/{projectIdOrKey}/role/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Delete Actor"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Delete Actor"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Delete Actor"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"description": "The user account ID of the user to remove from the project role.",
			"default": "5b10ac8d82e05b22cc7d4ef5",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Delete Actor"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "group",
			"description": "The name of the group to remove from the project role. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Delete Actor"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"description": "The ID of the group to remove from the project role. This parameter cannot be used with the `group` parameter.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "groupId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Delete Actor"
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
						"Project Role Actors"
					],
					"operation": [
						"Delete Actor"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/project/{projectIdOrKey}/role/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Add Actor Users"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Add Actor Users"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Add Actor Users"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "group",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The name of the group to add. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
			"routing": {
				"send": {
					"property": "group",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Add Actor Users"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The ID of the group to add. This parameter cannot be used with the `group` parameter.",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Add Actor Users"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The user account ID of the user to add.",
			"routing": {
				"send": {
					"property": "user",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Add Actor Users"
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
						"Project Role Actors"
					],
					"operation": [
						"Add Actor Users"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/project/{projectIdOrKey}/role/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Set Actors"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Set Actors"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Set Actors"
					]
				}
			}
		},
		{
			"displayName": "Categorised Actors",
			"name": "categorisedActors",
			"type": "json",
			"default": "{}",
			"description": "The actors to add to the project role.\n\nAdd groups using:\n\n *  `atlassian-group-role-actor` and a list of group names.\n *  `atlassian-group-role-actor-id` and a list of group IDs.\n\nAs a group's name can change, use of `atlassian-group-role-actor-id` is recommended. For example, `\"atlassian-group-role-actor-id\":[\"eef79f81-0b89-4fca-a736-4be531a10869\",\"77f6ab39-e755-4570-a6ae-2d7a8df0bcb8\"]`.\n\nAdd users using `atlassian-user-role-actor` and a list of account IDs. For example, `\"atlassian-user-role-actor\":[\"12345678-9abc-def1-2345-6789abcdef12\", \"abcdef12-3456-789a-bcde-f123456789ab\"]`.",
			"routing": {
				"send": {
					"property": "categorisedActors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Set Actors"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.",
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
						"Project Role Actors"
					],
					"operation": [
						"Set Actors"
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
						"Project Role Actors"
					],
					"operation": [
						"Set Actors"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/role/{id}/actors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Delete Project Role Actors From Role"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Delete Project Role Actors From Role"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"description": "The user account ID of the user to remove as a default actor.",
			"default": "5b10ac8d82e05b22cc7d4ef5",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Delete Project Role Actors From Role"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"description": "The group ID of the group to be removed as a default actor. This parameter cannot be used with the `group` parameter.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "groupId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Delete Project Role Actors From Role"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "group",
			"description": "The group name of the group to be removed as a default actor.This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Delete Project Role Actors From Role"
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
						"Project Role Actors"
					],
					"operation": [
						"Delete Project Role Actors From Role"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/role/{id}/actors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Get Project Role Actors For Role"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Get Project Role Actors For Role"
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
						"Project Role Actors"
					],
					"operation": [
						"Get Project Role Actors For Role"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/role/{id}/actors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Add Project Role Actors To Role"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the project role. Use [Get all project roles](#api-rest-api-3-role-get) to get a list of project role IDs.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Add Project Role Actors To Role"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "group",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The name of the group to add as a default actor. This parameter cannot be used with the `groupId` parameter. As a group's name can change,use of `groupId` is recommended. This parameter accepts a comma-separated list. For example, `\"group\":[\"project-admin\", \"jira-developers\"]`.",
			"routing": {
				"send": {
					"property": "group",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Add Project Role Actors To Role"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The ID of the group to add as a default actor. This parameter cannot be used with the `group` parameter This parameter accepts a comma-separated list. For example, `\"groupId\":[\"77f6ab39-e755-4570-a6ae-2d7a8df0bcb8\", \"0c011f85-69ed-49c4-a801-3b18d0f771bc\"]`.",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Add Project Role Actors To Role"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The account IDs of the users to add as default actors. This parameter accepts a comma-separated list. For example, `\"user\":[\"5b10a2844c20165700ede21g\", \"5b109f2e9729b51b54dc274d\"]`.",
			"routing": {
				"send": {
					"property": "user",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Role Actors"
					],
					"operation": [
						"Add Project Role Actors To Role"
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
						"Project Role Actors"
					],
					"operation": [
						"Add Project Role Actors To Role"
					]
				}
			}
		},
];
