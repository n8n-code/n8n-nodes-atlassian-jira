import type { INodeProperties } from 'n8n-workflow';

export const announcementBannerDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Announcement Banner"
					]
				}
			},
			"options": [
				{
					"name": "Get Banner",
					"value": "Get Banner",
					"action": "Get announcement banner configuration",
					"description": "Returns the current announcement banner configuration.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/announcementBanner"
						}
					}
				},
				{
					"name": "Set Banner",
					"value": "Set Banner",
					"action": "Update announcement banner configuration",
					"description": "Updates the announcement banner configuration.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/announcementBanner"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/announcementBanner",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Announcement Banner"
					],
					"operation": [
						"Get Banner"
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
						"Announcement Banner"
					],
					"operation": [
						"Get Banner"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/announcementBanner",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Announcement Banner"
					],
					"operation": [
						"Set Banner"
					]
				}
			}
		},
		{
			"displayName": "Is Dismissible",
			"name": "isDismissible",
			"type": "boolean",
			"default": true,
			"description": "Flag indicating if the announcement banner can be dismissed by the user.",
			"routing": {
				"send": {
					"property": "isDismissible",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Announcement Banner"
					],
					"operation": [
						"Set Banner"
					]
				}
			}
		},
		{
			"displayName": "Is Enabled",
			"name": "isEnabled",
			"type": "boolean",
			"default": true,
			"description": "Flag indicating if the announcement banner is enabled or not.",
			"routing": {
				"send": {
					"property": "isEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Announcement Banner"
					],
					"operation": [
						"Set Banner"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "message",
			"type": "string",
			"default": "",
			"description": "The text on the announcement banner.",
			"routing": {
				"send": {
					"property": "message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Announcement Banner"
					],
					"operation": [
						"Set Banner"
					]
				}
			}
		},
		{
			"displayName": "Visibility",
			"name": "visibility",
			"type": "string",
			"default": "",
			"description": "Visibility of the announcement banner. Can be public or private.",
			"routing": {
				"send": {
					"property": "visibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Announcement Banner"
					],
					"operation": [
						"Set Banner"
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
						"Announcement Banner"
					],
					"operation": [
						"Set Banner"
					]
				}
			}
		},
];
