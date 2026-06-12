import type { INodeProperties } from 'n8n-workflow';

export const screenTabsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					]
				}
			},
			"options": [
				{
					"name": "Get All Screen Tabs",
					"value": "Get All Screen Tabs",
					"action": "Get all screen tabs",
					"description": "Returns the list of tabs for a screen.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) when the project key is specified, providing that the screen is associated with the project through a Screen Scheme and Issue Type Screen Scheme.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/screens/{{$parameter[\"screenId\"]}}/tabs"
						}
					}
				},
				{
					"name": "Add Screen Tab",
					"value": "Add Screen Tab",
					"action": "Create screen tab",
					"description": "Creates a tab for a screen.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/screens/{{$parameter[\"screenId\"]}}/tabs"
						}
					}
				},
				{
					"name": "Delete Screen Tab",
					"value": "Delete Screen Tab",
					"action": "Delete screen tab",
					"description": "Deletes a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/screens/{{$parameter[\"screenId\"]}}/tabs/{{$parameter[\"tabId\"]}}"
						}
					}
				},
				{
					"name": "Rename Screen Tab",
					"value": "Rename Screen Tab",
					"action": "Update screen tab",
					"description": "Updates the name of a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/screens/{{$parameter[\"screenId\"]}}/tabs/{{$parameter[\"tabId\"]}}"
						}
					}
				},
				{
					"name": "Move Screen Tab",
					"value": "Move Screen Tab",
					"action": "Move screen tab",
					"description": "Moves a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/screens/{{$parameter[\"screenId\"]}}/tabs/{{$parameter[\"tabId\"]}}/move/{{$parameter[\"pos\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/screens/{screenId}/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Get All Screen Tabs"
					]
				}
			}
		},
		{
			"displayName": "Screen ID",
			"name": "screenId",
			"required": true,
			"description": "The ID of the screen.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Get All Screen Tabs"
					]
				}
			}
		},
		{
			"displayName": "Project Key",
			"name": "projectKey",
			"description": "The key of the project.",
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
						"Screen Tabs"
					],
					"operation": [
						"Get All Screen Tabs"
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
						"Screen Tabs"
					],
					"operation": [
						"Get All Screen Tabs"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/screens/{screenId}/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Add Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "Screen ID",
			"name": "screenId",
			"required": true,
			"description": "The ID of the screen.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Add Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "The ID of the screen tab.",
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
						"Screen Tabs"
					],
					"operation": [
						"Add Screen Tab"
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
			"description": "The name of the screen tab. The maximum length is 255 characters.",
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
						"Screen Tabs"
					],
					"operation": [
						"Add Screen Tab"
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
						"Screen Tabs"
					],
					"operation": [
						"Add Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/screens/{screenId}/tabs/{tabId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Delete Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "Screen ID",
			"name": "screenId",
			"required": true,
			"description": "The ID of the screen.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Delete Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "Tab ID",
			"name": "tabId",
			"required": true,
			"description": "The ID of the screen tab.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Delete Screen Tab"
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
						"Screen Tabs"
					],
					"operation": [
						"Delete Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/screens/{screenId}/tabs/{tabId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Rename Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "Screen ID",
			"name": "screenId",
			"required": true,
			"description": "The ID of the screen.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Rename Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "Tab ID",
			"name": "tabId",
			"required": true,
			"description": "The ID of the screen tab.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Rename Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "The ID of the screen tab.",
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
						"Screen Tabs"
					],
					"operation": [
						"Rename Screen Tab"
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
			"description": "The name of the screen tab. The maximum length is 255 characters.",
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
						"Screen Tabs"
					],
					"operation": [
						"Rename Screen Tab"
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
						"Screen Tabs"
					],
					"operation": [
						"Rename Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/screens/{screenId}/tabs/{tabId}/move/{pos}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Move Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "Screen ID",
			"name": "screenId",
			"required": true,
			"description": "The ID of the screen.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Move Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "Tab ID",
			"name": "tabId",
			"required": true,
			"description": "The ID of the screen tab.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Move Screen Tab"
					]
				}
			}
		},
		{
			"displayName": "Pos",
			"name": "pos",
			"required": true,
			"description": "The position of tab. The base index is 0.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tabs"
					],
					"operation": [
						"Move Screen Tab"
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
						"Screen Tabs"
					],
					"operation": [
						"Move Screen Tab"
					]
				}
			}
		},
];
