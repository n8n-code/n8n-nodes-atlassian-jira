import type { INodeProperties } from 'n8n-workflow';

export const dashboardsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					]
				}
			},
			"options": [
				{
					"name": "Get All Dashboards",
					"value": "Get All Dashboards",
					"action": "Get all dashboards",
					"description": "Returns a list of dashboards owned by or shared with the user. The list may be filtered to include only favorite or owned dashboards.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/dashboard"
						}
					}
				},
				{
					"name": "Create Dashboard",
					"value": "Create Dashboard",
					"action": "Create dashboard",
					"description": "Creates a dashboard.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/dashboard"
						}
					}
				},
				{
					"name": "Get All Available Dashboard Gadgets",
					"value": "Get All Available Dashboard Gadgets",
					"action": "Get available gadgets",
					"description": "Gets a list of all available gadgets that can be added to all dashboards.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/dashboard/gadgets"
						}
					}
				},
				{
					"name": "Get Dashboards Paginated",
					"value": "Get Dashboards Paginated",
					"action": "Search for dashboards",
					"description": "Returns a [paginated](#pagination) list of dashboards. This operation is similar to [Get dashboards](#api-rest-api-3-dashboard-get) except that the results can be refined to include dashboards that have specific attributes. For example, dashboards with a particular name. When multiple attributes are specified only filters matching all attributes are returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The following dashboards that match the query parameters are returned:\n\n *  Dashboards owned by the user. Not returned for anonymous users.\n *  Dashboards shared with a group that the user is a member of. Not returned for anonymous users.\n *  Dashboards shared with a private project that the user can browse. Not returned for anonymous users.\n *  Dashboards shared with a public project.\n *  Dashboards shared with the public.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/dashboard/search"
						}
					}
				},
				{
					"name": "Get All Gadgets",
					"value": "Get All Gadgets",
					"action": "Get gadgets",
					"description": "Returns a list of dashboard gadgets on a dashboard.\n\nThis operation returns:\n\n *  Gadgets from a list of IDs, when `id` is set.\n *  Gadgets with a module key, when `moduleKey` is set.\n *  Gadgets from a list of URIs, when `uri` is set.\n *  All gadgets, when no other parameters are set.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/dashboard/{{$parameter[\"dashboardId\"]}}/gadget"
						}
					}
				},
				{
					"name": "Add Gadget",
					"value": "Add Gadget",
					"action": "Add gadget to dashboard",
					"description": "Adds a gadget to a dashboard.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/dashboard/{{$parameter[\"dashboardId\"]}}/gadget"
						}
					}
				},
				{
					"name": "Remove Gadget",
					"value": "Remove Gadget",
					"action": "Remove gadget from dashboard",
					"description": "Removes a dashboard gadget from a dashboard.\n\nWhen a gadget is removed from a dashboard, other gadgets in the same column are moved up to fill the emptied position.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/dashboard/{{$parameter[\"dashboardId\"]}}/gadget/{{$parameter[\"gadgetId\"]}}"
						}
					}
				},
				{
					"name": "Update Gadget",
					"value": "Update Gadget",
					"action": "Update gadget on dashboard",
					"description": "Changes the title, position, and color of the gadget on a dashboard.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/dashboard/{{$parameter[\"dashboardId\"]}}/gadget/{{$parameter[\"gadgetId\"]}}"
						}
					}
				},
				{
					"name": "Get Dashboard Item Property Keys",
					"value": "Get Dashboard Item Property Keys",
					"action": "Get dashboard item property keys",
					"description": "Returns the keys of all properties for a dashboard item.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must be the owner of the dashboard or have the dashboard shared with them. Note, users with the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) are considered owners of the System dashboard. The System dashboard is considered to be shared with all other users, and is accessible to anonymous users when Jira’s anonymous access is permitted.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/dashboard/{{$parameter[\"dashboardId\"]}}/items/{{$parameter[\"itemId\"]}}/properties"
						}
					}
				},
				{
					"name": "Delete Dashboard Item Property",
					"value": "Delete Dashboard Item Property",
					"action": "Delete dashboard item property",
					"description": "Deletes a dashboard item property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must be the owner of the dashboard. Note, users with the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) are considered owners of the System dashboard.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/dashboard/{{$parameter[\"dashboardId\"]}}/items/{{$parameter[\"itemId\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Get Dashboard Item Property",
					"value": "Get Dashboard Item Property",
					"action": "Get dashboard item property",
					"description": "Returns the key and value of a dashboard item property.\n\nA dashboard item enables an app to add user-specific information to a user dashboard. Dashboard items are exposed to users as gadgets that users can add to their dashboards. For more information on how users do this, see [Adding and customizing gadgets](https://confluence.atlassian.com/x/7AeiLQ).\n\nWhen an app creates a dashboard item it registers a callback to receive the dashboard item ID. The callback fires whenever the item is rendered or, where the item is configurable, the user edits the item. The app then uses this resource to store the item's content or configuration details. For more information on working with dashboard items, see [ Building a dashboard item for a JIRA Connect add-on](https://developer.atlassian.com/server/jira/platform/guide-building-a-dashboard-item-for-a-jira-connect-add-on-33746254/) and the [Dashboard Item](https://developer.atlassian.com/cloud/jira/platform/modules/dashboard-item/) documentation.\n\nThere is no resource to set or get dashboard items.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must be the owner of the dashboard or have the dashboard shared with them. Note, users with the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) are considered owners of the System dashboard. The System dashboard is considered to be shared with all other users, and is accessible to anonymous users when Jira’s anonymous access is permitted.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/dashboard/{{$parameter[\"dashboardId\"]}}/items/{{$parameter[\"itemId\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Set Dashboard Item Property",
					"value": "Set Dashboard Item Property",
					"action": "Set dashboard item property",
					"description": "Sets the value of a dashboard item property. Use this resource in apps to store custom data against a dashboard item.\n\nA dashboard item enables an app to add user-specific information to a user dashboard. Dashboard items are exposed to users as gadgets that users can add to their dashboards. For more information on how users do this, see [Adding and customizing gadgets](https://confluence.atlassian.com/x/7AeiLQ).\n\nWhen an app creates a dashboard item it registers a callback to receive the dashboard item ID. The callback fires whenever the item is rendered or, where the item is configurable, the user edits the item. The app then uses this resource to store the item's content or configuration details. For more information on working with dashboard items, see [ Building a dashboard item for a JIRA Connect add-on](https://developer.atlassian.com/server/jira/platform/guide-building-a-dashboard-item-for-a-jira-connect-add-on-33746254/) and the [Dashboard Item](https://developer.atlassian.com/cloud/jira/platform/modules/dashboard-item/) documentation.\n\nThere is no resource to set or get dashboard items.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must be the owner of the dashboard. Note, users with the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) are considered owners of the System dashboard.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/dashboard/{{$parameter[\"dashboardId\"]}}/items/{{$parameter[\"itemId\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Delete Dashboard",
					"value": "Delete Dashboard",
					"action": "Delete dashboard",
					"description": "Deletes a dashboard.\n\n**[Permissions](#permissions) required:** None\n\nThe dashboard to be deleted must be owned by the user.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/dashboard/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Dashboard",
					"value": "Get Dashboard",
					"action": "Get dashboard",
					"description": "Returns a dashboard.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.\n\nHowever, to get a dashboard, the dashboard must be shared with the user or the user must own it. Note, users with the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) are considered owners of the System dashboard. The System dashboard is considered to be shared with all other users.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/dashboard/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Dashboard",
					"value": "Update Dashboard",
					"action": "Update dashboard",
					"description": "Updates a dashboard, replacing all the dashboard details with those provided.\n\n**[Permissions](#permissions) required:** None\n\nThe dashboard to be updated must be owned by the user.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/dashboard/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Copy Dashboard",
					"value": "Copy Dashboard",
					"action": "Copy dashboard",
					"description": "Copies a dashboard. Any values provided in the `dashboard` parameter replace those in the copied dashboard.\n\n**[Permissions](#permissions) required:** None\n\nThe dashboard to be copied must be owned by or shared with the user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/dashboard/{{$parameter[\"id\"]}}/copy"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/dashboard",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get All Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "The filter applied to the list of dashboards. Valid values are:\n\n *  `favourite` Returns dashboards the user has marked as favorite.\n *  `my` Returns dashboards owned by the user.",
			"default": "my",
			"type": "options",
			"options": [
				{
					"name": "My",
					"value": "my"
				},
				{
					"name": "Favourite",
					"value": "favourite"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get All Dashboards"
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
						"Dashboards"
					],
					"operation": [
						"Get All Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 20,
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
						"Dashboards"
					],
					"operation": [
						"Get All Dashboards"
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
						"Dashboards"
					],
					"operation": [
						"Get All Dashboards"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/dashboard",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Create Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the dashboard.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Create Dashboard"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Edit Permissions",
			"name": "editPermissions",
			"type": "json",
			"default": "[\n  {\n    \"group\": {},\n    \"project\": {\n      \"archivedBy\": {\n        \"applicationRoles\": {\n          \"items\": [\n            {\n              \"defaultGroups\": [\n                null\n              ],\n              \"defaultGroupsDetails\": [\n                {}\n              ],\n              \"groupDetails\": [\n                {}\n              ],\n              \"groups\": [\n                null\n              ]\n            }\n          ],\n          \"pagingCallback\": {}\n        },\n        \"avatarUrls\": {},\n        \"groups\": {\n          \"items\": [\n            {}\n          ],\n          \"pagingCallback\": {}\n        }\n      },\n      \"avatarUrls\": {},\n      \"components\": [\n        {\n          \"assignee\": {},\n          \"lead\": {},\n          \"realAssignee\": {}\n        }\n      ],\n      \"deletedBy\": {},\n      \"insight\": {},\n      \"issueTypeHierarchy\": {\n        \"levels\": [\n          {\n            \"issueTypeIds\": [\n              null\n            ]\n          }\n        ]\n      },\n      \"issueTypes\": [\n        {\n          \"scope\": {\n            \"project\": {\n              \"avatarUrls\": {},\n              \"projectCategory\": {}\n            }\n          }\n        }\n      ],\n      \"landingPageInfo\": {},\n      \"lead\": {},\n      \"permissions\": {},\n      \"projectCategory\": {},\n      \"versions\": [\n        {\n          \"issuesStatusForFixVersion\": {},\n          \"operations\": [\n            {}\n          ]\n        }\n      ]\n    },\n    \"role\": {\n      \"actors\": [\n        {\n          \"actorGroup\": {},\n          \"actorUser\": {}\n        }\n      ],\n      \"scope\": {}\n    },\n    \"user\": {\n      \"avatarUrls\": {}\n    }\n  }\n]",
			"description": "The edit permissions for the dashboard.",
			"routing": {
				"send": {
					"property": "editPermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Create Dashboard"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the dashboard.",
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
						"Dashboards"
					],
					"operation": [
						"Create Dashboard"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Share Permissions",
			"name": "sharePermissions",
			"type": "json",
			"default": "[\n  {\n    \"group\": {},\n    \"project\": {\n      \"archivedBy\": {\n        \"applicationRoles\": {\n          \"items\": [\n            {\n              \"defaultGroups\": [\n                null\n              ],\n              \"defaultGroupsDetails\": [\n                {}\n              ],\n              \"groupDetails\": [\n                {}\n              ],\n              \"groups\": [\n                null\n              ]\n            }\n          ],\n          \"pagingCallback\": {}\n        },\n        \"avatarUrls\": {},\n        \"groups\": {\n          \"items\": [\n            {}\n          ],\n          \"pagingCallback\": {}\n        }\n      },\n      \"avatarUrls\": {},\n      \"components\": [\n        {\n          \"assignee\": {},\n          \"lead\": {},\n          \"realAssignee\": {}\n        }\n      ],\n      \"deletedBy\": {},\n      \"insight\": {},\n      \"issueTypeHierarchy\": {\n        \"levels\": [\n          {\n            \"issueTypeIds\": [\n              null\n            ]\n          }\n        ]\n      },\n      \"issueTypes\": [\n        {\n          \"scope\": {\n            \"project\": {\n              \"avatarUrls\": {},\n              \"projectCategory\": {}\n            }\n          }\n        }\n      ],\n      \"landingPageInfo\": {},\n      \"lead\": {},\n      \"permissions\": {},\n      \"projectCategory\": {},\n      \"versions\": [\n        {\n          \"issuesStatusForFixVersion\": {},\n          \"operations\": [\n            {}\n          ]\n        }\n      ]\n    },\n    \"role\": {\n      \"actors\": [\n        {\n          \"actorGroup\": {},\n          \"actorUser\": {}\n        }\n      ],\n      \"scope\": {}\n    },\n    \"user\": {\n      \"avatarUrls\": {}\n    }\n  }\n]",
			"description": "The share permissions for the dashboard.",
			"routing": {
				"send": {
					"property": "sharePermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Create Dashboard"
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
						"Dashboards"
					],
					"operation": [
						"Create Dashboard"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/dashboard/gadgets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get All Available Dashboard Gadgets"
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
						"Dashboards"
					],
					"operation": [
						"Get All Available Dashboard Gadgets"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/dashboard/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
					]
				}
			}
		},
		{
			"displayName": "Dashboard Name",
			"name": "dashboardName",
			"description": "String used to perform a case-insensitive partial match with `name`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dashboardName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"description": "User account ID used to return dashboards with the matching `owner.accountId`. This parameter cannot be used with the `owner` parameter.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "accountId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"description": "This parameter is deprecated because of privacy changes. Use `accountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. User name used to return dashboards with the matching `owner.name`. This parameter cannot be used with the `accountId` parameter.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "owner",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
					]
				}
			}
		},
		{
			"displayName": "Groupname",
			"name": "groupname",
			"description": "As a group's name can change, use of `groupId` is recommended. Group name used to return dashboards that are shared with a group that matches `sharePermissions.group.name`. This parameter cannot be used with the `groupId` parameter.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "groupname",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"description": "Group ID used to return dashboards that are shared with a group that matches `sharePermissions.group.groupId`. This parameter cannot be used with the `groupname` parameter.",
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"description": "Project ID used to returns dashboards that are shared with a project that matches `sharePermissions.project.id`.",
			"default": 0,
			"type": "number",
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "[Order](#ordering) the results by a field:\n\n *  `description` Sorts by dashboard description. Note that this sort works independently of whether the expand to display the description field is in use.\n *  `favourite_count` Sorts by dashboard popularity.\n *  `id` Sorts by dashboard ID.\n *  `is_favourite` Sorts by whether the dashboard is marked as a favorite.\n *  `name` Sorts by dashboard name.\n *  `owner` Sorts by dashboard owner name.",
			"default": "name",
			"type": "options",
			"options": [
				{
					"name": "Description",
					"value": "description"
				},
				{
					"name": "Description",
					"value": "-description"
				},
				{
					"name": "Description",
					"value": "+description"
				},
				{
					"name": "Favorite Count",
					"value": "favorite_count"
				},
				{
					"name": "Favorite Count",
					"value": "-favorite_count"
				},
				{
					"name": "Favorite Count",
					"value": "+favorite_count"
				},
				{
					"name": "ID",
					"value": "id"
				},
				{
					"name": "ID",
					"value": "-id"
				},
				{
					"name": "ID",
					"value": "+id"
				},
				{
					"name": "Is Favorite",
					"value": "is_favorite"
				},
				{
					"name": "Is Favorite",
					"value": "-is_favorite"
				},
				{
					"name": "Is Favorite",
					"value": "+is_favorite"
				},
				{
					"name": "Name",
					"value": "name"
				},
				{
					"name": "Name",
					"value": "-name"
				},
				{
					"name": "Name",
					"value": "+name"
				},
				{
					"name": "Owner",
					"value": "owner"
				},
				{
					"name": "Owner",
					"value": "-owner"
				},
				{
					"name": "Owner",
					"value": "+owner"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 50,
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "The status to filter by. It may be active, archived or deleted.",
			"default": "active",
			"type": "options",
			"options": [
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Archived",
					"value": "archived"
				},
				{
					"name": "Deleted",
					"value": "deleted"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about dashboard in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `description` Returns the description of the dashboard.\n *  `owner` Returns the owner of the dashboard.\n *  `viewUrl` Returns the URL that is used to view the dashboard.\n *  `favourite` Returns `isFavourite`, an indicator of whether the user has set the dashboard as a favorite.\n *  `favouritedCount` Returns `popularity`, a count of how many users have set this dashboard as a favorite.\n *  `sharePermissions` Returns details of the share permissions defined for the dashboard.\n *  `editPermissions` Returns details of the edit permissions defined for the dashboard.\n *  `isWritable` Returns whether the current user has permission to edit the dashboard.",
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards Paginated"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/dashboard/{dashboardId}/gadget",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get All Gadgets"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardId",
			"required": true,
			"description": "The ID of the dashboard.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get All Gadgets"
					]
				}
			}
		},
		{
			"displayName": "Module Key",
			"name": "moduleKey",
			"description": "The list of gadgets module keys. To include multiple module keys, separate module keys with ampersand: `moduleKey=key:one&moduleKey=key:two`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "moduleKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get All Gadgets"
					]
				}
			}
		},
		{
			"displayName": "Uri",
			"name": "uri",
			"description": "The list of gadgets URIs. To include multiple URIs, separate URIs with ampersand: `uri=/rest/example/uri/1&uri=/rest/example/uri/2`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "uri",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get All Gadgets"
					]
				}
			}
		},
		{
			"displayName": "Gadget ID",
			"name": "gadgetId",
			"description": "The list of gadgets IDs. To include multiple IDs, separate IDs with ampersand: `gadgetId=10000&gadgetId=10001`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "gadgetId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get All Gadgets"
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
						"Dashboards"
					],
					"operation": [
						"Get All Gadgets"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/dashboard/{dashboardId}/gadget",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Add Gadget"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardId",
			"required": true,
			"description": "The ID of the dashboard.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Add Gadget"
					]
				}
			}
		},
		{
			"displayName": "Color",
			"name": "color",
			"type": "string",
			"default": "",
			"description": "The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.",
			"routing": {
				"send": {
					"property": "color",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Add Gadget"
					]
				}
			}
		},
		{
			"displayName": "Ignore Uri And Module Key Validation",
			"name": "ignoreUriAndModuleKeyValidation",
			"type": "boolean",
			"default": true,
			"description": "Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an application that isn't installed.",
			"routing": {
				"send": {
					"property": "ignoreUriAndModuleKeyValidation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Add Gadget"
					]
				}
			}
		},
		{
			"displayName": "Module Key",
			"name": "moduleKey",
			"type": "string",
			"default": "",
			"description": "The module key of the gadget type. Can't be provided with `uri`.",
			"routing": {
				"send": {
					"property": "moduleKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Add Gadget"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"type": "json",
			"default": "{}",
			"description": "Details of a gadget position.",
			"routing": {
				"send": {
					"property": "position",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Add Gadget"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"description": "The title of the gadget.",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Add Gadget"
					]
				}
			}
		},
		{
			"displayName": "Uri",
			"name": "uri",
			"type": "string",
			"default": "",
			"description": "The URI of the gadget type. Can't be provided with `moduleKey`.",
			"routing": {
				"send": {
					"property": "uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Add Gadget"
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
						"Dashboards"
					],
					"operation": [
						"Add Gadget"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/dashboard/{dashboardId}/gadget/{gadgetId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Remove Gadget"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardId",
			"required": true,
			"description": "The ID of the dashboard.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Remove Gadget"
					]
				}
			}
		},
		{
			"displayName": "Gadget ID",
			"name": "gadgetId",
			"required": true,
			"description": "The ID of the gadget.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Remove Gadget"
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
						"Dashboards"
					],
					"operation": [
						"Remove Gadget"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/dashboard/{dashboardId}/gadget/{gadgetId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Update Gadget"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardId",
			"required": true,
			"description": "The ID of the dashboard.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Update Gadget"
					]
				}
			}
		},
		{
			"displayName": "Gadget ID",
			"name": "gadgetId",
			"required": true,
			"description": "The ID of the gadget.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Update Gadget"
					]
				}
			}
		},
		{
			"displayName": "Color",
			"name": "color",
			"type": "string",
			"default": "",
			"description": "The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.",
			"routing": {
				"send": {
					"property": "color",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Update Gadget"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"type": "json",
			"default": "{}",
			"description": "Details of a gadget position.",
			"routing": {
				"send": {
					"property": "position",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Update Gadget"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"description": "The title of the gadget.",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Update Gadget"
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
						"Dashboards"
					],
					"operation": [
						"Update Gadget"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/dashboard/{dashboardId}/items/{itemId}/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboard Item Property Keys"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardId",
			"required": true,
			"description": "The ID of the dashboard.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboard Item Property Keys"
					]
				}
			}
		},
		{
			"displayName": "Item ID",
			"name": "itemId",
			"required": true,
			"description": "The ID of the dashboard item.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboard Item Property Keys"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboard Item Property Keys"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/dashboard/{dashboardId}/items/{itemId}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardId",
			"required": true,
			"description": "The ID of the dashboard.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "Item ID",
			"name": "itemId",
			"required": true,
			"description": "The ID of the dashboard item.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the dashboard item property.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboard Item Property"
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
						"Dashboards"
					],
					"operation": [
						"Delete Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/dashboard/{dashboardId}/items/{itemId}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardId",
			"required": true,
			"description": "The ID of the dashboard.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "Item ID",
			"name": "itemId",
			"required": true,
			"description": "The ID of the dashboard item.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the dashboard item property.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboard Item Property"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/dashboard/{dashboardId}/items/{itemId}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Set Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardId",
			"required": true,
			"description": "The ID of the dashboard.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Set Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "Item ID",
			"name": "itemId",
			"required": true,
			"description": "The ID of the dashboard item.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Set Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the dashboard item property. The maximum length is 255 characters. For dashboard items with a spec URI and no complete module key, if the provided propertyKey is equal to \"config\", the request body's JSON must be an object with all keys and values as strings.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Set Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/dashboard/{dashboardId}/items/{itemId}/properties/{propertyKey}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Set Dashboard Item Property"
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
						"Dashboards"
					],
					"operation": [
						"Set Dashboard Item Property"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/dashboard/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboard"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the dashboard.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboard"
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
						"Dashboards"
					],
					"operation": [
						"Delete Dashboard"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/dashboard/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboard"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the dashboard.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboard"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboard"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/dashboard/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Update Dashboard"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the dashboard to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Update Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the dashboard.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Update Dashboard"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Edit Permissions",
			"name": "editPermissions",
			"type": "json",
			"default": "[\n  {\n    \"group\": {},\n    \"project\": {\n      \"archivedBy\": {\n        \"applicationRoles\": {\n          \"items\": [\n            {\n              \"defaultGroups\": [\n                null\n              ],\n              \"defaultGroupsDetails\": [\n                {}\n              ],\n              \"groupDetails\": [\n                {}\n              ],\n              \"groups\": [\n                null\n              ]\n            }\n          ],\n          \"pagingCallback\": {}\n        },\n        \"avatarUrls\": {},\n        \"groups\": {\n          \"items\": [\n            {}\n          ],\n          \"pagingCallback\": {}\n        }\n      },\n      \"avatarUrls\": {},\n      \"components\": [\n        {\n          \"assignee\": {},\n          \"lead\": {},\n          \"realAssignee\": {}\n        }\n      ],\n      \"deletedBy\": {},\n      \"insight\": {},\n      \"issueTypeHierarchy\": {\n        \"levels\": [\n          {\n            \"issueTypeIds\": [\n              null\n            ]\n          }\n        ]\n      },\n      \"issueTypes\": [\n        {\n          \"scope\": {\n            \"project\": {\n              \"avatarUrls\": {},\n              \"projectCategory\": {}\n            }\n          }\n        }\n      ],\n      \"landingPageInfo\": {},\n      \"lead\": {},\n      \"permissions\": {},\n      \"projectCategory\": {},\n      \"versions\": [\n        {\n          \"issuesStatusForFixVersion\": {},\n          \"operations\": [\n            {}\n          ]\n        }\n      ]\n    },\n    \"role\": {\n      \"actors\": [\n        {\n          \"actorGroup\": {},\n          \"actorUser\": {}\n        }\n      ],\n      \"scope\": {}\n    },\n    \"user\": {\n      \"avatarUrls\": {}\n    }\n  }\n]",
			"description": "The edit permissions for the dashboard.",
			"routing": {
				"send": {
					"property": "editPermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Update Dashboard"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the dashboard.",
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
						"Dashboards"
					],
					"operation": [
						"Update Dashboard"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Share Permissions",
			"name": "sharePermissions",
			"type": "json",
			"default": "[\n  {\n    \"group\": {},\n    \"project\": {\n      \"archivedBy\": {\n        \"applicationRoles\": {\n          \"items\": [\n            {\n              \"defaultGroups\": [\n                null\n              ],\n              \"defaultGroupsDetails\": [\n                {}\n              ],\n              \"groupDetails\": [\n                {}\n              ],\n              \"groups\": [\n                null\n              ]\n            }\n          ],\n          \"pagingCallback\": {}\n        },\n        \"avatarUrls\": {},\n        \"groups\": {\n          \"items\": [\n            {}\n          ],\n          \"pagingCallback\": {}\n        }\n      },\n      \"avatarUrls\": {},\n      \"components\": [\n        {\n          \"assignee\": {},\n          \"lead\": {},\n          \"realAssignee\": {}\n        }\n      ],\n      \"deletedBy\": {},\n      \"insight\": {},\n      \"issueTypeHierarchy\": {\n        \"levels\": [\n          {\n            \"issueTypeIds\": [\n              null\n            ]\n          }\n        ]\n      },\n      \"issueTypes\": [\n        {\n          \"scope\": {\n            \"project\": {\n              \"avatarUrls\": {},\n              \"projectCategory\": {}\n            }\n          }\n        }\n      ],\n      \"landingPageInfo\": {},\n      \"lead\": {},\n      \"permissions\": {},\n      \"projectCategory\": {},\n      \"versions\": [\n        {\n          \"issuesStatusForFixVersion\": {},\n          \"operations\": [\n            {}\n          ]\n        }\n      ]\n    },\n    \"role\": {\n      \"actors\": [\n        {\n          \"actorGroup\": {},\n          \"actorUser\": {}\n        }\n      ],\n      \"scope\": {}\n    },\n    \"user\": {\n      \"avatarUrls\": {}\n    }\n  }\n]",
			"description": "The share permissions for the dashboard.",
			"routing": {
				"send": {
					"property": "sharePermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Update Dashboard"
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
						"Dashboards"
					],
					"operation": [
						"Update Dashboard"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/dashboard/{id}/copy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Copy Dashboard"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Copy Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the dashboard.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Copy Dashboard"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Edit Permissions",
			"name": "editPermissions",
			"type": "json",
			"default": "[\n  {\n    \"group\": {},\n    \"project\": {\n      \"archivedBy\": {\n        \"applicationRoles\": {\n          \"items\": [\n            {\n              \"defaultGroups\": [\n                null\n              ],\n              \"defaultGroupsDetails\": [\n                {}\n              ],\n              \"groupDetails\": [\n                {}\n              ],\n              \"groups\": [\n                null\n              ]\n            }\n          ],\n          \"pagingCallback\": {}\n        },\n        \"avatarUrls\": {},\n        \"groups\": {\n          \"items\": [\n            {}\n          ],\n          \"pagingCallback\": {}\n        }\n      },\n      \"avatarUrls\": {},\n      \"components\": [\n        {\n          \"assignee\": {},\n          \"lead\": {},\n          \"realAssignee\": {}\n        }\n      ],\n      \"deletedBy\": {},\n      \"insight\": {},\n      \"issueTypeHierarchy\": {\n        \"levels\": [\n          {\n            \"issueTypeIds\": [\n              null\n            ]\n          }\n        ]\n      },\n      \"issueTypes\": [\n        {\n          \"scope\": {\n            \"project\": {\n              \"avatarUrls\": {},\n              \"projectCategory\": {}\n            }\n          }\n        }\n      ],\n      \"landingPageInfo\": {},\n      \"lead\": {},\n      \"permissions\": {},\n      \"projectCategory\": {},\n      \"versions\": [\n        {\n          \"issuesStatusForFixVersion\": {},\n          \"operations\": [\n            {}\n          ]\n        }\n      ]\n    },\n    \"role\": {\n      \"actors\": [\n        {\n          \"actorGroup\": {},\n          \"actorUser\": {}\n        }\n      ],\n      \"scope\": {}\n    },\n    \"user\": {\n      \"avatarUrls\": {}\n    }\n  }\n]",
			"description": "The edit permissions for the dashboard.",
			"routing": {
				"send": {
					"property": "editPermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Copy Dashboard"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the dashboard.",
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
						"Dashboards"
					],
					"operation": [
						"Copy Dashboard"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Share Permissions",
			"name": "sharePermissions",
			"type": "json",
			"default": "[\n  {\n    \"group\": {},\n    \"project\": {\n      \"archivedBy\": {\n        \"applicationRoles\": {\n          \"items\": [\n            {\n              \"defaultGroups\": [\n                null\n              ],\n              \"defaultGroupsDetails\": [\n                {}\n              ],\n              \"groupDetails\": [\n                {}\n              ],\n              \"groups\": [\n                null\n              ]\n            }\n          ],\n          \"pagingCallback\": {}\n        },\n        \"avatarUrls\": {},\n        \"groups\": {\n          \"items\": [\n            {}\n          ],\n          \"pagingCallback\": {}\n        }\n      },\n      \"avatarUrls\": {},\n      \"components\": [\n        {\n          \"assignee\": {},\n          \"lead\": {},\n          \"realAssignee\": {}\n        }\n      ],\n      \"deletedBy\": {},\n      \"insight\": {},\n      \"issueTypeHierarchy\": {\n        \"levels\": [\n          {\n            \"issueTypeIds\": [\n              null\n            ]\n          }\n        ]\n      },\n      \"issueTypes\": [\n        {\n          \"scope\": {\n            \"project\": {\n              \"avatarUrls\": {},\n              \"projectCategory\": {}\n            }\n          }\n        }\n      ],\n      \"landingPageInfo\": {},\n      \"lead\": {},\n      \"permissions\": {},\n      \"projectCategory\": {},\n      \"versions\": [\n        {\n          \"issuesStatusForFixVersion\": {},\n          \"operations\": [\n            {}\n          ]\n        }\n      ]\n    },\n    \"role\": {\n      \"actors\": [\n        {\n          \"actorGroup\": {},\n          \"actorUser\": {}\n        }\n      ],\n      \"scope\": {}\n    },\n    \"user\": {\n      \"avatarUrls\": {}\n    }\n  }\n]",
			"description": "The share permissions for the dashboard.",
			"routing": {
				"send": {
					"property": "sharePermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Copy Dashboard"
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
						"Dashboards"
					],
					"operation": [
						"Copy Dashboard"
					]
				}
			}
		},
];
