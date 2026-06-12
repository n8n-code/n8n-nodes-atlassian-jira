import type { INodeProperties } from 'n8n-workflow';

export const filterSharingDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					]
				}
			},
			"options": [
				{
					"name": "Get Default Share Scope",
					"value": "Get Default Share Scope",
					"action": "Get default share scope",
					"description": "Returns the default sharing settings for new filters and dashboards for a user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/filter/defaultShareScope"
						}
					}
				},
				{
					"name": "Set Default Share Scope",
					"value": "Set Default Share Scope",
					"action": "Set default share scope",
					"description": "Sets the default sharing for new filters and dashboards for a user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/filter/defaultShareScope"
						}
					}
				},
				{
					"name": "Get Share Permissions",
					"value": "Get Share Permissions",
					"action": "Get share permissions",
					"description": "Returns the share permissions for a filter. A filter can be shared with groups, projects, all logged-in users, or the public. Sharing with all logged-in users or the public is known as a global share permission.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, share permissions are only returned for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}/permission"
						}
					}
				},
				{
					"name": "Add Share Permission",
					"value": "Add Share Permission",
					"action": "Add share permission",
					"description": "Add a share permissions to a filter. If you add a global share permission (one for all logged-in users or the public) it will overwrite all share permissions for the filter.\n\nBe aware that this operation uses different objects for updating share permissions compared to [Update filter](#api-rest-api-3-filter-id-put).\n\n**[Permissions](#permissions) required:** *Share dashboards and filters* [global permission](https://confluence.atlassian.com/x/x4dKLg) and the user must own the filter.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}/permission"
						}
					}
				},
				{
					"name": "Delete Share Permission",
					"value": "Delete Share Permission",
					"action": "Delete share permission",
					"description": "Deletes a share permission from a filter.\n\n**[Permissions](#permissions) required:** Permission to access Jira and the user must own the filter.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}/permission/{{$parameter[\"permissionId\"]}}"
						}
					}
				},
				{
					"name": "Get Share Permission",
					"value": "Get Share Permission",
					"action": "Get share permission",
					"description": "Returns a share permission for a filter. A filter can be shared with groups, projects, all logged-in users, or the public. Sharing with all logged-in users or the public is known as a global share permission.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, a share permission is only returned for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}/permission/{{$parameter[\"permissionId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/filter/defaultShareScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Get Default Share Scope"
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
						"Filter Sharing"
					],
					"operation": [
						"Get Default Share Scope"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/filter/defaultShareScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Set Default Share Scope"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scope",
			"name": "scope",
			"type": "options",
			"default": "GLOBAL",
			"description": "The scope of the default sharing for new filters and dashboards:\n\n *  `AUTHENTICATED` Shared with all logged-in users.\n *  `GLOBAL` Shared with all logged-in users. This shows as `AUTHENTICATED` in the response.\n *  `PRIVATE` Not shared with any users.",
			"options": [
				{
					"name": "GLOBAL",
					"value": "GLOBAL"
				},
				{
					"name": "AUTHENTICATED",
					"value": "AUTHENTICATED"
				},
				{
					"name": "PRIVATE",
					"value": "PRIVATE"
				}
			],
			"routing": {
				"send": {
					"property": "scope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Set Default Share Scope"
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
						"Filter Sharing"
					],
					"operation": [
						"Set Default Share Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/filter/{id}/permission",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Get Share Permissions"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Get Share Permissions"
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
						"Filter Sharing"
					],
					"operation": [
						"Get Share Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/filter/{id}/permission",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Add Share Permission"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Add Share Permission"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"type": "string",
			"default": "",
			"description": "The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.",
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
						"Filter Sharing"
					],
					"operation": [
						"Add Share Permission"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"description": "The ID of the group, which uniquely identifies the group across all Atlassian products.For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*. Cannot be provided with `groupname`.",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Add Share Permission"
					]
				}
			}
		},
		{
			"displayName": "Groupname",
			"name": "groupname",
			"type": "string",
			"default": "",
			"description": "The name of the group to share the filter with. Set `type` to `group`. Please note that the name of a group is mutable, to reliably identify a group use `groupId`.",
			"routing": {
				"send": {
					"property": "groupname",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Add Share Permission"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"type": "string",
			"default": "",
			"description": "The ID of the project to share the filter with. Set `type` to `project`.",
			"routing": {
				"send": {
					"property": "projectId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Add Share Permission"
					]
				}
			}
		},
		{
			"displayName": "Project Role ID",
			"name": "projectRoleId",
			"type": "string",
			"default": "",
			"description": "The ID of the project role to share the filter with. Set `type` to `projectRole` and the `projectId` for the project that the role is in.",
			"routing": {
				"send": {
					"property": "projectRoleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Add Share Permission"
					]
				}
			}
		},
		{
			"displayName": "Rights",
			"name": "rights",
			"type": "number",
			"default": 0,
			"description": "The rights for the share permission.",
			"routing": {
				"send": {
					"property": "rights",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Add Share Permission"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "user",
			"description": "The type of the share permission.Specify the type as follows:\n\n *  `user` Share with a user.\n *  `group` Share with a group. Specify `groupname` as well.\n *  `project` Share with a project. Specify `projectId` as well.\n *  `projectRole` Share with a project role in a project. Specify `projectId` and `projectRoleId` as well.\n *  `global` Share globally, including anonymous users. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.\n *  `authenticated` Share with all logged-in users. This shows as `loggedin` in the response. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.",
			"options": [
				{
					"name": "User",
					"value": "user"
				},
				{
					"name": "Project",
					"value": "project"
				},
				{
					"name": "Group",
					"value": "group"
				},
				{
					"name": "Project Role",
					"value": "projectRole"
				},
				{
					"name": "Global",
					"value": "global"
				},
				{
					"name": "Authenticated",
					"value": "authenticated"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Add Share Permission"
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
						"Filter Sharing"
					],
					"operation": [
						"Add Share Permission"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/filter/{id}/permission/{permissionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Delete Share Permission"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Delete Share Permission"
					]
				}
			}
		},
		{
			"displayName": "Permission ID",
			"name": "permissionId",
			"required": true,
			"description": "The ID of the share permission.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Delete Share Permission"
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
						"Filter Sharing"
					],
					"operation": [
						"Delete Share Permission"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/filter/{id}/permission/{permissionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Get Share Permission"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Get Share Permission"
					]
				}
			}
		},
		{
			"displayName": "Permission ID",
			"name": "permissionId",
			"required": true,
			"description": "The ID of the share permission.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filter Sharing"
					],
					"operation": [
						"Get Share Permission"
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
						"Filter Sharing"
					],
					"operation": [
						"Get Share Permission"
					]
				}
			}
		},
];
