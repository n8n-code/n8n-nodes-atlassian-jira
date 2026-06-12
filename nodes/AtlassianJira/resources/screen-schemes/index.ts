import type { INodeProperties } from 'n8n-workflow';

export const screenSchemesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Schemes"
					]
				}
			},
			"options": [
				{
					"name": "Get Screen Schemes",
					"value": "Get Screen Schemes",
					"action": "Get screen schemes",
					"description": "Returns a [paginated](#pagination) list of screen schemes.\n\nOnly screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/screenscheme"
						}
					}
				},
				{
					"name": "Create Screen Scheme",
					"value": "Create Screen Scheme",
					"action": "Create screen scheme",
					"description": "Creates a screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/screenscheme"
						}
					}
				},
				{
					"name": "Delete Screen Scheme",
					"value": "Delete Screen Scheme",
					"action": "Delete screen scheme",
					"description": "Deletes a screen scheme. A screen scheme cannot be deleted if it is used in an issue type screen scheme.\n\nOnly screens schemes used in classic projects can be deleted.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/screenscheme/{{$parameter[\"screenSchemeId\"]}}"
						}
					}
				},
				{
					"name": "Update Screen Scheme",
					"value": "Update Screen Scheme",
					"action": "Update screen scheme",
					"description": "Updates a screen scheme. Only screen schemes used in classic projects can be updated.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/screenscheme/{{$parameter[\"screenSchemeId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/screenscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Schemes"
					],
					"operation": [
						"Get Screen Schemes"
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
						"Screen Schemes"
					],
					"operation": [
						"Get Screen Schemes"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 25,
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
						"Screen Schemes"
					],
					"operation": [
						"Get Screen Schemes"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "The list of screen scheme IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.",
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
						"Screen Schemes"
					],
					"operation": [
						"Get Screen Schemes"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) include additional information in the response. This parameter accepts `issueTypeScreenSchemes` that, for each screen schemes, returns information about the issue type screen scheme the screen scheme is assigned to.",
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
						"Screen Schemes"
					],
					"operation": [
						"Get Screen Schemes"
					]
				}
			}
		},
		{
			"displayName": "Query String",
			"name": "queryString",
			"description": "String used to perform a case-insensitive partial match with screen scheme name.",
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
						"Screen Schemes"
					],
					"operation": [
						"Get Screen Schemes"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "[Order](#ordering) the results by a field:\n\n *  `id` Sorts by screen scheme ID.\n *  `name` Sorts by screen scheme name.",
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
						"Screen Schemes"
					],
					"operation": [
						"Get Screen Schemes"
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
						"Screen Schemes"
					],
					"operation": [
						"Get Screen Schemes"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/screenscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Schemes"
					],
					"operation": [
						"Create Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the screen scheme. The maximum length is 255 characters.",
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
						"Screen Schemes"
					],
					"operation": [
						"Create Screen Scheme"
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
			"description": "The name of the screen scheme. The name must be unique. The maximum length is 255 characters.",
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
						"Screen Schemes"
					],
					"operation": [
						"Create Screen Scheme"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Screens",
			"name": "screens",
			"type": "json",
			"default": "{}",
			"description": "The IDs of the screens for the screen types of the screen scheme.",
			"routing": {
				"send": {
					"property": "screens",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Schemes"
					],
					"operation": [
						"Create Screen Scheme"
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
						"Screen Schemes"
					],
					"operation": [
						"Create Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/screenscheme/{screenSchemeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Schemes"
					],
					"operation": [
						"Delete Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Screen Scheme ID",
			"name": "screenSchemeId",
			"required": true,
			"description": "The ID of the screen scheme.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Schemes"
					],
					"operation": [
						"Delete Screen Scheme"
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
						"Screen Schemes"
					],
					"operation": [
						"Delete Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/screenscheme/{screenSchemeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Schemes"
					],
					"operation": [
						"Update Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Screen Scheme ID",
			"name": "screenSchemeId",
			"required": true,
			"description": "The ID of the screen scheme.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Schemes"
					],
					"operation": [
						"Update Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the screen scheme. The maximum length is 255 characters.",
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
						"Screen Schemes"
					],
					"operation": [
						"Update Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the screen scheme. The name must be unique. The maximum length is 255 characters.",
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
						"Screen Schemes"
					],
					"operation": [
						"Update Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Screens",
			"name": "screens",
			"type": "json",
			"default": "{}",
			"description": "The IDs of the screens for the screen types of the screen scheme.",
			"routing": {
				"send": {
					"property": "screens",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Screen Schemes"
					],
					"operation": [
						"Update Screen Scheme"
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
						"Screen Schemes"
					],
					"operation": [
						"Update Screen Scheme"
					]
				}
			}
		},
];
