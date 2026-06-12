import type { INodeProperties } from 'n8n-workflow';

export const issueNotificationSchemesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					]
				}
			},
			"options": [
				{
					"name": "Get Notification Schemes",
					"value": "Get Notification Schemes",
					"action": "Get notification schemes paginated",
					"description": "Returns a [paginated](#pagination) list of [notification schemes](https://confluence.atlassian.com/x/8YdKLg) ordered by the display name.\n\n*Note that you should allow for events without recipients to appear in responses.*\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, the user must have permission to administer at least one project associated with a notification scheme for it to be returned.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/notificationscheme"
						}
					}
				},
				{
					"name": "Create Notification Scheme",
					"value": "Create Notification Scheme",
					"action": "Create notification scheme",
					"description": "Creates a notification scheme with notifications. You can create up to 1000 notifications per request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/notificationscheme"
						}
					}
				},
				{
					"name": "Get Notification Scheme To Project Mappings",
					"value": "Get Notification Scheme To Project Mappings",
					"action": "Get projects using notification schemes paginated",
					"description": "Returns a [paginated](#pagination) mapping of project that have notification scheme assigned. You can provide either one or multiple notification scheme IDs or project IDs to filter by. If you don't provide any, this will return a list of all mappings. Note that only company-managed (classic) projects are supported. This is because team-managed projects don't have a concept of a default notification scheme. The mappings are ordered by projectId.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/notificationscheme/project"
						}
					}
				},
				{
					"name": "Get Notification Scheme",
					"value": "Get Notification Scheme",
					"action": "Get notification scheme",
					"description": "Returns a [notification scheme](https://confluence.atlassian.com/x/8YdKLg), including the list of events and the recipients who will receive notifications for those events.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, the user must have permission to administer at least one project associated with the notification scheme.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/notificationscheme/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Notification Scheme",
					"value": "Update Notification Scheme",
					"action": "Update notification scheme",
					"description": "Updates a notification scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/notificationscheme/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Add Notifications",
					"value": "Add Notifications",
					"action": "Add notifications to notification scheme",
					"description": "Adds notifications to a notification scheme. You can add up to 1000 notifications per request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/notificationscheme/{{$parameter[\"id\"]}}/notification"
						}
					}
				},
				{
					"name": "Delete Notification Scheme",
					"value": "Delete Notification Scheme",
					"action": "Delete notification scheme",
					"description": "Deletes a notification scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/notificationscheme/{{$parameter[\"notificationSchemeId\"]}}"
						}
					}
				},
				{
					"name": "Remove Notification From Notification Scheme",
					"value": "Remove Notification From Notification Scheme",
					"action": "Remove notification from notification scheme",
					"description": "Removes a notification from a notification scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/notificationscheme/{{$parameter[\"notificationSchemeId\"]}}/notification/{{$parameter[\"notificationId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/notificationscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Schemes"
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Schemes"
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Schemes"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "The list of notification schemes IDs to be filtered by",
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Schemes"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"description": "The list of projects IDs to be filtered by",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Schemes"
					]
				}
			}
		},
		{
			"displayName": "Only Default",
			"name": "onlyDefault",
			"description": "When set to true, returns only the default notification scheme. If you provide project IDs not associated with the default, returns an empty page. The default value is false.",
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Schemes"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `all` Returns all expandable information\n *  `field` Returns information about any custom fields assigned to receive an event\n *  `group` Returns information about any groups assigned to receive an event\n *  `notificationSchemeEvents` Returns a list of event associations. This list is returned for all expandable information\n *  `projectRole` Returns information about any project roles assigned to receive an event\n *  `user` Returns information about any users assigned to receive an event",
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Schemes"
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Schemes"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/notificationscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Create Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the notification scheme.",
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Create Notification Scheme"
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
			"description": "The name of the notification scheme. Must be unique (case-insensitive).",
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Create Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "Notification Scheme Events",
			"name": "notificationSchemeEvents",
			"type": "json",
			"default": "[\n  {\n    \"event\": {},\n    \"notifications\": [\n      {}\n    ]\n  }\n]",
			"description": "The list of notifications which should be added to the notification scheme.",
			"routing": {
				"send": {
					"property": "notificationSchemeEvents",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Create Notification Scheme"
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Create Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/notificationscheme/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Scheme To Project Mappings"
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Scheme To Project Mappings"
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Scheme To Project Mappings"
					]
				}
			}
		},
		{
			"displayName": "Notification Scheme ID",
			"name": "notificationSchemeId",
			"description": "The list of notifications scheme IDs to be filtered out",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "notificationSchemeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Scheme To Project Mappings"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"description": "The list of project IDs to be filtered out",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Scheme To Project Mappings"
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Scheme To Project Mappings"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/notificationscheme/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the notification scheme. Use [Get notification schemes paginated](#api-rest-api-3-notificationscheme-get) to get a list of notification scheme IDs.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `all` Returns all expandable information\n *  `field` Returns information about any custom fields assigned to receive an event\n *  `group` Returns information about any groups assigned to receive an event\n *  `notificationSchemeEvents` Returns a list of event associations. This list is returned for all expandable information\n *  `projectRole` Returns information about any project roles assigned to receive an event\n *  `user` Returns information about any users assigned to receive an event",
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Scheme"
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Get Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/notificationscheme/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Update Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the notification scheme.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Update Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the notification scheme.",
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Update Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the notification scheme. Must be unique.",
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Update Notification Scheme"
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Update Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/notificationscheme/{id}/notification",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Add Notifications"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the notification scheme.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Add Notifications"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Notification Scheme Events",
			"name": "notificationSchemeEvents",
			"type": "json",
			"default": "[\n  {\n    \"event\": {},\n    \"notifications\": [\n      {}\n    ]\n  }\n]",
			"description": "The list of notifications which should be added to the notification scheme.",
			"routing": {
				"send": {
					"property": "notificationSchemeEvents",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Add Notifications"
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Add Notifications"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/notificationscheme/{notificationSchemeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Delete Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "Notification Scheme ID",
			"name": "notificationSchemeId",
			"required": true,
			"description": "The ID of the notification scheme.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Delete Notification Scheme"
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Delete Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/notificationscheme/{notificationSchemeId}/notification/{notificationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Remove Notification From Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "Notification Scheme ID",
			"name": "notificationSchemeId",
			"required": true,
			"description": "The ID of the notification scheme.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Remove Notification From Notification Scheme"
					]
				}
			}
		},
		{
			"displayName": "Notification ID",
			"name": "notificationId",
			"required": true,
			"description": "The ID of the notification.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Notification Schemes"
					],
					"operation": [
						"Remove Notification From Notification Scheme"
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
						"Issue Notification Schemes"
					],
					"operation": [
						"Remove Notification From Notification Scheme"
					]
				}
			}
		},
];
