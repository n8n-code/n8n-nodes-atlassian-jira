import type { INodeProperties } from 'n8n-workflow';

export const screenTabFieldsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tab Fields"
					]
				}
			},
			"options": [
				{
					"name": "Get All Screen Tab Fields",
					"value": "Get All Screen Tab Fields",
					"action": "Get all screen tab fields",
					"description": "Returns all fields for a screen tab.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) when the project key is specified, providing that the screen is associated with the project through a Screen Scheme and Issue Type Screen Scheme.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/screens/{{$parameter[\"screenId\"]}}/tabs/{{$parameter[\"tabId\"]}}/fields"
						}
					}
				},
				{
					"name": "Add Screen Tab Field",
					"value": "Add Screen Tab Field",
					"action": "Add screen tab field",
					"description": "Adds a field to a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/screens/{{$parameter[\"screenId\"]}}/tabs/{{$parameter[\"tabId\"]}}/fields"
						}
					}
				},
				{
					"name": "Remove Screen Tab Field",
					"value": "Remove Screen Tab Field",
					"action": "Remove screen tab field",
					"description": "Removes a field from a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/screens/{{$parameter[\"screenId\"]}}/tabs/{{$parameter[\"tabId\"]}}/fields/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Move Screen Tab Field",
					"value": "Move Screen Tab Field",
					"action": "Move screen tab field",
					"description": "Moves a screen tab field.\n\nIf `after` and `position` are provided in the request, `position` is ignored.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/screens/{{$parameter[\"screenId\"]}}/tabs/{{$parameter[\"tabId\"]}}/fields/{{$parameter[\"id\"]}}/move"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/screens/{screenId}/tabs/{tabId}/fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tab Fields"
					],
					"operation": [
						"Get All Screen Tab Fields"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Get All Screen Tab Fields"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Get All Screen Tab Fields"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Get All Screen Tab Fields"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Get All Screen Tab Fields"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/screens/{screenId}/tabs/{tabId}/fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tab Fields"
					],
					"operation": [
						"Add Screen Tab Field"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Add Screen Tab Field"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Add Screen Tab Field"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Field ID",
			"name": "fieldId",
			"type": "string",
			"default": "",
			"description": "The ID of the field to add.",
			"routing": {
				"send": {
					"property": "fieldId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tab Fields"
					],
					"operation": [
						"Add Screen Tab Field"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Add Screen Tab Field"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/screens/{screenId}/tabs/{tabId}/fields/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tab Fields"
					],
					"operation": [
						"Remove Screen Tab Field"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Remove Screen Tab Field"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Remove Screen Tab Field"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tab Fields"
					],
					"operation": [
						"Remove Screen Tab Field"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Remove Screen Tab Field"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/screens/{screenId}/tabs/{tabId}/fields/{id}/move",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tab Fields"
					],
					"operation": [
						"Move Screen Tab Field"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Move Screen Tab Field"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Move Screen Tab Field"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Tab Fields"
					],
					"operation": [
						"Move Screen Tab Field"
					]
				}
			}
		},
		{
			"displayName": "After",
			"name": "after",
			"type": "string",
			"default": "",
			"description": "The ID of the screen tab field after which to place the moved screen tab field. Required if `position` isn't provided.",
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
						"Screen Tab Fields"
					],
					"operation": [
						"Move Screen Tab Field"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"type": "options",
			"default": "Earlier",
			"description": "The named position to which the screen tab field should be moved. Required if `after` isn't provided.",
			"options": [
				{
					"name": "Earlier",
					"value": "Earlier"
				},
				{
					"name": "Later",
					"value": "Later"
				},
				{
					"name": "First",
					"value": "First"
				},
				{
					"name": "Last",
					"value": "Last"
				}
			],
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
						"Screen Tab Fields"
					],
					"operation": [
						"Move Screen Tab Field"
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
						"Screen Tab Fields"
					],
					"operation": [
						"Move Screen Tab Field"
					]
				}
			}
		},
];
