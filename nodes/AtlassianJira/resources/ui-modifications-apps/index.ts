import type { INodeProperties } from 'n8n-workflow';

export const uiModificationsAppsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"UI Modifications Apps"
					]
				}
			},
			"options": [
				{
					"name": "Get UI Modifications",
					"value": "Get UI Modifications",
					"action": "Get UI modifications",
					"description": "Gets UI modifications. UI modifications can only be retrieved by Forge apps.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/uiModifications"
						}
					}
				},
				{
					"name": "Create UI Modification",
					"value": "Create UI Modification",
					"action": "Create UI modification",
					"description": "Creates a UI modification. UI modification can only be created by Forge apps.\n\nEach app can define up to 100 UI modifications. Each UI modification can define up to 1000 contexts.\n\n**[Permissions](#permissions) required:**\n\n *  *None* if the UI modification is created without contexts.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for one or more projects, if the UI modification is created with contexts.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/uiModifications"
						}
					}
				},
				{
					"name": "Delete UI Modification",
					"value": "Delete UI Modification",
					"action": "Delete UI modification",
					"description": "Deletes a UI modification. All the contexts that belong to the UI modification are deleted too. UI modification can only be deleted by Forge apps.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/uiModifications/{{$parameter[\"uiModificationId\"]}}"
						}
					}
				},
				{
					"name": "Update UI Modification",
					"value": "Update UI Modification",
					"action": "Update UI modification",
					"description": "Updates a UI modification. UI modification can only be updated by Forge apps.\n\nEach UI modification can define up to 1000 contexts.\n\n**[Permissions](#permissions) required:**\n\n *  *None* if the UI modification is created without contexts.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for one or more projects, if the UI modification is created with contexts.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/uiModifications/{{$parameter[\"uiModificationId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/uiModifications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"UI Modifications Apps"
					],
					"operation": [
						"Get UI Modifications"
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
						"UI Modifications Apps"
					],
					"operation": [
						"Get UI Modifications"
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
						"UI Modifications Apps"
					],
					"operation": [
						"Get UI Modifications"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use expand to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `data` Returns UI modification data.\n *  `contexts` Returns UI modification contexts.",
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
						"UI Modifications Apps"
					],
					"operation": [
						"Get UI Modifications"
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
						"UI Modifications Apps"
					],
					"operation": [
						"Get UI Modifications"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/uiModifications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"UI Modifications Apps"
					],
					"operation": [
						"Create UI Modification"
					]
				}
			}
		},
		{
			"displayName": "Contexts",
			"name": "contexts",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "List of contexts of the UI modification. The maximum number of contexts is 1000.",
			"routing": {
				"send": {
					"property": "contexts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"UI Modifications Apps"
					],
					"operation": [
						"Create UI Modification"
					]
				}
			}
		},
		{
			"displayName": "Data",
			"name": "data",
			"type": "string",
			"default": "",
			"description": "The data of the UI modification. The maximum size of the data is 50000 characters.",
			"routing": {
				"send": {
					"property": "data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"UI Modifications Apps"
					],
					"operation": [
						"Create UI Modification"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the UI modification. The maximum length is 255 characters.",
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
						"UI Modifications Apps"
					],
					"operation": [
						"Create UI Modification"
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
			"description": "The name of the UI modification. The maximum length is 255 characters.",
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
						"UI Modifications Apps"
					],
					"operation": [
						"Create UI Modification"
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
						"UI Modifications Apps"
					],
					"operation": [
						"Create UI Modification"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/uiModifications/{uiModificationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"UI Modifications Apps"
					],
					"operation": [
						"Delete UI Modification"
					]
				}
			}
		},
		{
			"displayName": "UI Modification ID",
			"name": "uiModificationId",
			"required": true,
			"description": "The ID of the UI modification.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"UI Modifications Apps"
					],
					"operation": [
						"Delete UI Modification"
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
						"UI Modifications Apps"
					],
					"operation": [
						"Delete UI Modification"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/uiModifications/{uiModificationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"UI Modifications Apps"
					],
					"operation": [
						"Update UI Modification"
					]
				}
			}
		},
		{
			"displayName": "UI Modification ID",
			"name": "uiModificationId",
			"required": true,
			"description": "The ID of the UI modification.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"UI Modifications Apps"
					],
					"operation": [
						"Update UI Modification"
					]
				}
			}
		},
		{
			"displayName": "Contexts",
			"name": "contexts",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "List of contexts of the UI modification. The maximum number of contexts is 1000. If provided, replaces all existing contexts.",
			"routing": {
				"send": {
					"property": "contexts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"UI Modifications Apps"
					],
					"operation": [
						"Update UI Modification"
					]
				}
			}
		},
		{
			"displayName": "Data",
			"name": "data",
			"type": "string",
			"default": "",
			"description": "The data of the UI modification. The maximum size of the data is 50000 characters.",
			"routing": {
				"send": {
					"property": "data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"UI Modifications Apps"
					],
					"operation": [
						"Update UI Modification"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the UI modification. The maximum length is 255 characters.",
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
						"UI Modifications Apps"
					],
					"operation": [
						"Update UI Modification"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the UI modification. The maximum length is 255 characters.",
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
						"UI Modifications Apps"
					],
					"operation": [
						"Update UI Modification"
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
						"UI Modifications Apps"
					],
					"operation": [
						"Update UI Modification"
					]
				}
			}
		},
];
