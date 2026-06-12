import type { INodeProperties } from 'n8n-workflow';

export const issuePrioritiesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					]
				}
			},
			"options": [
				{
					"name": "Create Priority",
					"value": "Create Priority",
					"action": "Create priority",
					"description": "Creates an issue priority.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/priority"
						}
					}
				},
				{
					"name": "Set Default Priority",
					"value": "Set Default Priority",
					"action": "Set default priority",
					"description": "Sets default issue priority.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/priority/default"
						}
					}
				},
				{
					"name": "Move Priorities",
					"value": "Move Priorities",
					"action": "Move priorities",
					"description": "Changes the order of issue priorities.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/priority/move"
						}
					}
				},
				{
					"name": "Search Priorities",
					"value": "Search Priorities",
					"action": "Search priorities",
					"description": "Returns a [paginated](#pagination) list of priorities. The list can contain all priorities or a subset determined by any combination of these criteria:\n\n *  a list of priority IDs. Any invalid priority IDs are ignored.\n *  whether the field configuration is a default. This returns priorities from company-managed (classic) projects only, as there is no concept of default priorities in team-managed projects.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/priority/search"
						}
					}
				},
				{
					"name": "Delete Priority",
					"value": "Delete Priority",
					"action": "Delete priority",
					"description": "Deletes an issue priority.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/priority/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Priority",
					"value": "Get Priority",
					"action": "Get priority",
					"description": "Returns an issue priority.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/priority/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Priority",
					"value": "Update Priority",
					"action": "Update priority",
					"description": "Updates an issue priority.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/priority/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /rest/api/3/priority",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Create Priority"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the priority.",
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
						"Issue Priorities"
					],
					"operation": [
						"Create Priority"
					]
				}
			}
		},
		{
			"displayName": "Icon URL",
			"name": "iconUrl",
			"type": "options",
			"default": "/images/icons/priorities/blocker.png",
			"description": "The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used.",
			"options": [
				{
					"name": "Images Icons Priorities Blocker Png",
					"value": "/images/icons/priorities/blocker.png"
				},
				{
					"name": "Images Icons Priorities Critical Png",
					"value": "/images/icons/priorities/critical.png"
				},
				{
					"name": "Images Icons Priorities High Png",
					"value": "/images/icons/priorities/high.png"
				},
				{
					"name": "Images Icons Priorities Highest Png",
					"value": "/images/icons/priorities/highest.png"
				},
				{
					"name": "Images Icons Priorities Low Png",
					"value": "/images/icons/priorities/low.png"
				},
				{
					"name": "Images Icons Priorities Lowest Png",
					"value": "/images/icons/priorities/lowest.png"
				},
				{
					"name": "Images Icons Priorities Major Png",
					"value": "/images/icons/priorities/major.png"
				},
				{
					"name": "Images Icons Priorities Medium Png",
					"value": "/images/icons/priorities/medium.png"
				},
				{
					"name": "Images Icons Priorities Minor Png",
					"value": "/images/icons/priorities/minor.png"
				},
				{
					"name": "Images Icons Priorities Trivial Png",
					"value": "/images/icons/priorities/trivial.png"
				}
			],
			"routing": {
				"send": {
					"property": "iconUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Create Priority"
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
			"description": "The name of the priority. Must be unique.",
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
						"Issue Priorities"
					],
					"operation": [
						"Create Priority"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Status Color",
			"name": "statusColor",
			"type": "string",
			"default": "",
			"description": "The status color of the priority in 3-digit or 6-digit hexadecimal format.",
			"routing": {
				"send": {
					"property": "statusColor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Create Priority"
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
						"Issue Priorities"
					],
					"operation": [
						"Create Priority"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/priority/default",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Set Default Priority"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the new default issue priority. Must be an existing ID or null. Setting this to null erases the default priority setting.",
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
						"Issue Priorities"
					],
					"operation": [
						"Set Default Priority"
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
						"Issue Priorities"
					],
					"operation": [
						"Set Default Priority"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/priority/move",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Move Priorities"
					]
				}
			}
		},
		{
			"displayName": "After",
			"name": "after",
			"type": "string",
			"default": "",
			"description": "The ID of the priority. Required if `position` isn't provided.",
			"routing": {
				"send": {
					"property": "after",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Move Priorities"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of issue IDs to be reordered. Cannot contain duplicates nor after ID.",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Move Priorities"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"type": "string",
			"default": "",
			"description": "The position for issue priorities to be moved to. Required if `after` isn't provided.",
			"routing": {
				"send": {
					"property": "position",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Move Priorities"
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
						"Issue Priorities"
					],
					"operation": [
						"Move Priorities"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/priority/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Search Priorities"
					]
				}
			}
		},
		{
			"displayName": "Start At",
			"name": "startAt",
			"description": "The index of the first item to return in a page of results (page offset).",
			"default": "0",
			"type": "string",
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
						"Issue Priorities"
					],
					"operation": [
						"Search Priorities"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": "50",
			"type": "string",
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
						"Issue Priorities"
					],
					"operation": [
						"Search Priorities"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "The list of priority IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=2&id=3`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Search Priorities"
					]
				}
			}
		},
		{
			"displayName": "Only Default",
			"name": "onlyDefault",
			"description": "Whether only the default priority is returned.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "onlyDefault",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Search Priorities"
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
						"Issue Priorities"
					],
					"operation": [
						"Search Priorities"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/priority/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Delete Priority"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the issue priority.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Delete Priority"
					]
				}
			}
		},
		{
			"displayName": "Replace With",
			"name": "replaceWith",
			"required": true,
			"description": "The ID of the issue priority that will replace the currently selected resolution.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "replaceWith",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Delete Priority"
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
						"Issue Priorities"
					],
					"operation": [
						"Delete Priority"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/priority/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Get Priority"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the issue priority.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Get Priority"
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
						"Issue Priorities"
					],
					"operation": [
						"Get Priority"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/priority/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Update Priority"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the issue priority.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Update Priority"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the priority.",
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
						"Issue Priorities"
					],
					"operation": [
						"Update Priority"
					]
				}
			}
		},
		{
			"displayName": "Icon URL",
			"name": "iconUrl",
			"type": "options",
			"default": "/images/icons/priorities/blocker.png",
			"description": "The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used.",
			"options": [
				{
					"name": "Images Icons Priorities Blocker Png",
					"value": "/images/icons/priorities/blocker.png"
				},
				{
					"name": "Images Icons Priorities Critical Png",
					"value": "/images/icons/priorities/critical.png"
				},
				{
					"name": "Images Icons Priorities High Png",
					"value": "/images/icons/priorities/high.png"
				},
				{
					"name": "Images Icons Priorities Highest Png",
					"value": "/images/icons/priorities/highest.png"
				},
				{
					"name": "Images Icons Priorities Low Png",
					"value": "/images/icons/priorities/low.png"
				},
				{
					"name": "Images Icons Priorities Lowest Png",
					"value": "/images/icons/priorities/lowest.png"
				},
				{
					"name": "Images Icons Priorities Major Png",
					"value": "/images/icons/priorities/major.png"
				},
				{
					"name": "Images Icons Priorities Medium Png",
					"value": "/images/icons/priorities/medium.png"
				},
				{
					"name": "Images Icons Priorities Minor Png",
					"value": "/images/icons/priorities/minor.png"
				},
				{
					"name": "Images Icons Priorities Trivial Png",
					"value": "/images/icons/priorities/trivial.png"
				}
			],
			"routing": {
				"send": {
					"property": "iconUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Update Priority"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the priority. Must be unique.",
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
						"Issue Priorities"
					],
					"operation": [
						"Update Priority"
					]
				}
			}
		},
		{
			"displayName": "Status Color",
			"name": "statusColor",
			"type": "string",
			"default": "",
			"description": "The status color of the priority in 3-digit or 6-digit hexadecimal format.",
			"routing": {
				"send": {
					"property": "statusColor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Priorities"
					],
					"operation": [
						"Update Priority"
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
						"Issue Priorities"
					],
					"operation": [
						"Update Priority"
					]
				}
			}
		},
];
