import type { INodeProperties } from 'n8n-workflow';

export const screensDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Screens"
					]
				}
			},
			"options": [
				{
					"name": "Get Screens For Field",
					"value": "Get Screens For Field",
					"action": "Get screens for a field",
					"description": "Returns a [paginated](#pagination) list of the screens a field is used in.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/screens"
						}
					}
				},
				{
					"name": "Get Screens",
					"value": "Get Screens",
					"action": "Get screens",
					"description": "Returns a [paginated](#pagination) list of all screens or those specified by one or more screen IDs.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/screens"
						}
					}
				},
				{
					"name": "Create Screen",
					"value": "Create Screen",
					"action": "Create screen",
					"description": "Creates a screen with a default field tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/screens"
						}
					}
				},
				{
					"name": "Add Field To Default Screen",
					"value": "Add Field To Default Screen",
					"action": "Add field to default screen",
					"description": "Adds a field to the default tab of the default screen.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/screens/addToDefault/{{$parameter[\"fieldId\"]}}"
						}
					}
				},
				{
					"name": "Delete Screen",
					"value": "Delete Screen",
					"action": "Delete screen",
					"description": "Deletes a screen. A screen cannot be deleted if it is used in a screen scheme, workflow, or workflow draft.\n\nOnly screens used in classic projects can be deleted.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/screens/{{$parameter[\"screenId\"]}}"
						}
					}
				},
				{
					"name": "Update Screen",
					"value": "Update Screen",
					"action": "Update screen",
					"description": "Updates a screen. Only screens used in classic projects can be updated.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/screens/{{$parameter[\"screenId\"]}}"
						}
					}
				},
				{
					"name": "Get Available Screen Fields",
					"value": "Get Available Screen Fields",
					"action": "Get available screen fields",
					"description": "Returns the fields that can be added to a tab on a screen.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/screens/{{$parameter[\"screenId\"]}}/availableFields"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/field/{fieldId}/screens",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screens"
					],
					"operation": [
						"Get Screens For Field"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "fieldId",
			"required": true,
			"description": "The ID of the field to return screens for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Screens"
					],
					"operation": [
						"Get Screens For Field"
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
						"Screens"
					],
					"operation": [
						"Get Screens For Field"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 100,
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
						"Screens"
					],
					"operation": [
						"Get Screens For Field"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about screens in the response. This parameter accepts `tab` which returns details about the screen tabs the field is used in.",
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
						"Screens"
					],
					"operation": [
						"Get Screens For Field"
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
						"Screens"
					],
					"operation": [
						"Get Screens For Field"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/screens",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screens"
					],
					"operation": [
						"Get Screens"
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
						"Screens"
					],
					"operation": [
						"Get Screens"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 100,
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
						"Screens"
					],
					"operation": [
						"Get Screens"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "The list of screen IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.",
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
						"Screens"
					],
					"operation": [
						"Get Screens"
					]
				}
			}
		},
		{
			"displayName": "Query String",
			"name": "queryString",
			"description": "String used to perform a case-insensitive partial match with screen name.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "queryString",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Screens"
					],
					"operation": [
						"Get Screens"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
			"description": "The scope filter string. To filter by multiple scope, provide an ampersand-separated list. For example, `scope=GLOBAL&scope=PROJECT`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "scope",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Screens"
					],
					"operation": [
						"Get Screens"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "[Order](#ordering) the results by a field:\n\n *  `id` Sorts by screen ID.\n *  `name` Sorts by screen name.",
			"default": "name",
			"type": "options",
			"options": [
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
						"Screens"
					],
					"operation": [
						"Get Screens"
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
						"Screens"
					],
					"operation": [
						"Get Screens"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/screens",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screens"
					],
					"operation": [
						"Create Screen"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the screen. The maximum length is 255 characters.",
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
						"Screens"
					],
					"operation": [
						"Create Screen"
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
			"description": "The name of the screen. The name must be unique. The maximum length is 255 characters.",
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
						"Screens"
					],
					"operation": [
						"Create Screen"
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
						"Screens"
					],
					"operation": [
						"Create Screen"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/screens/addToDefault/{fieldId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screens"
					],
					"operation": [
						"Add Field To Default Screen"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "fieldId",
			"required": true,
			"description": "The ID of the field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Screens"
					],
					"operation": [
						"Add Field To Default Screen"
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
						"Screens"
					],
					"operation": [
						"Add Field To Default Screen"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/screens/{screenId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screens"
					],
					"operation": [
						"Delete Screen"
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
						"Screens"
					],
					"operation": [
						"Delete Screen"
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
						"Screens"
					],
					"operation": [
						"Delete Screen"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/screens/{screenId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screens"
					],
					"operation": [
						"Update Screen"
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
						"Screens"
					],
					"operation": [
						"Update Screen"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the screen. The maximum length is 255 characters.",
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
						"Screens"
					],
					"operation": [
						"Update Screen"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the screen. The name must be unique. The maximum length is 255 characters.",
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
						"Screens"
					],
					"operation": [
						"Update Screen"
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
						"Screens"
					],
					"operation": [
						"Update Screen"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/screens/{screenId}/availableFields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screens"
					],
					"operation": [
						"Get Available Screen Fields"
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
						"Screens"
					],
					"operation": [
						"Get Available Screen Fields"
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
						"Screens"
					],
					"operation": [
						"Get Available Screen Fields"
					]
				}
			}
		},
];
