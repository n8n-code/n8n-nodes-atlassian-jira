import type { INodeProperties } from 'n8n-workflow';

export const workflowTransitionPropertiesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					]
				}
			},
			"options": [
				{
					"name": "Delete Workflow Transition Property",
					"value": "Delete Workflow Transition Property",
					"action": "Delete workflow transition property",
					"description": "Deletes a property from a workflow transition. Transition properties are used to change the behavior of a transition. For more information, see [Transition properties](https://confluence.atlassian.com/x/zIhKLg#Advancedworkflowconfiguration-transitionproperties) and [Workflow properties](https://confluence.atlassian.com/x/JYlKLg).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/workflow/transitions/{{$parameter[\"transitionId\"]}}/properties"
						}
					}
				},
				{
					"name": "Get Workflow Transition Properties",
					"value": "Get Workflow Transition Properties",
					"action": "Get workflow transition properties",
					"description": "Returns the properties on a workflow transition. Transition properties are used to change the behavior of a transition. For more information, see [Transition properties](https://confluence.atlassian.com/x/zIhKLg#Advancedworkflowconfiguration-transitionproperties) and [Workflow properties](https://confluence.atlassian.com/x/JYlKLg).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/workflow/transitions/{{$parameter[\"transitionId\"]}}/properties"
						}
					}
				},
				{
					"name": "Create Workflow Transition Property",
					"value": "Create Workflow Transition Property",
					"action": "Create workflow transition property",
					"description": "Adds a property to a workflow transition. Transition properties are used to change the behavior of a transition. For more information, see [Transition properties](https://confluence.atlassian.com/x/zIhKLg#Advancedworkflowconfiguration-transitionproperties) and [Workflow properties](https://confluence.atlassian.com/x/JYlKLg).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/workflow/transitions/{{$parameter[\"transitionId\"]}}/properties"
						}
					}
				},
				{
					"name": "Update Workflow Transition Property",
					"value": "Update Workflow Transition Property",
					"action": "Update workflow transition property",
					"description": "Updates a workflow transition by changing the property value. Trying to update a property that does not exist results in a new property being added to the transition. Transition properties are used to change the behavior of a transition. For more information, see [Transition properties](https://confluence.atlassian.com/x/zIhKLg#Advancedworkflowconfiguration-transitionproperties) and [Workflow properties](https://confluence.atlassian.com/x/JYlKLg).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/workflow/transitions/{{$parameter[\"transitionId\"]}}/properties"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /rest/api/3/workflow/transitions/{transitionId}/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Delete Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Transition ID",
			"name": "transitionId",
			"required": true,
			"description": "The ID of the transition. To get the ID, view the workflow in text mode in the Jira admin settings. The ID is shown next to the transition.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Delete Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"required": true,
			"description": "The name of the transition property to delete, also known as the name of the property.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Delete Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Workflow Name",
			"name": "workflowName",
			"required": true,
			"description": "The name of the workflow that the transition belongs to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "workflowName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Delete Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Workflow Mode",
			"name": "workflowMode",
			"description": "The workflow status. Set to `live` for inactive workflows or `draft` for draft workflows. Active workflows cannot be edited.",
			"default": "live",
			"type": "options",
			"options": [
				{
					"name": "Live",
					"value": "live"
				},
				{
					"name": "Draft",
					"value": "draft"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "workflowMode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Delete Workflow Transition Property"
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
						"Workflow Transition Properties"
					],
					"operation": [
						"Delete Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/workflow/transitions/{transitionId}/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Get Workflow Transition Properties"
					]
				}
			}
		},
		{
			"displayName": "Transition ID",
			"name": "transitionId",
			"required": true,
			"description": "The ID of the transition. To get the ID, view the workflow in text mode in the Jira administration console. The ID is shown next to the transition.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Get Workflow Transition Properties"
					]
				}
			}
		},
		{
			"displayName": "Include Reserved Keys",
			"name": "includeReservedKeys",
			"description": "Some properties with keys that have the *jira.* prefix are reserved, which means they are not editable. To include these properties in the results, set this parameter to *true*.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeReservedKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Get Workflow Transition Properties"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"description": "The key of the property being returned, also known as the name of the property. If this parameter is not specified, all properties on the transition are returned.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Get Workflow Transition Properties"
					]
				}
			}
		},
		{
			"displayName": "Workflow Name",
			"name": "workflowName",
			"required": true,
			"description": "The name of the workflow that the transition belongs to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "workflowName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Get Workflow Transition Properties"
					]
				}
			}
		},
		{
			"displayName": "Workflow Mode",
			"name": "workflowMode",
			"description": "The workflow status. Set to *live* for active and inactive workflows, or *draft* for draft workflows.",
			"default": "live",
			"type": "options",
			"options": [
				{
					"name": "Live",
					"value": "live"
				},
				{
					"name": "Draft",
					"value": "draft"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "workflowMode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Get Workflow Transition Properties"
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
						"Workflow Transition Properties"
					],
					"operation": [
						"Get Workflow Transition Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/workflow/transitions/{transitionId}/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Create Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Transition ID",
			"name": "transitionId",
			"required": true,
			"description": "The ID of the transition. To get the ID, view the workflow in text mode in the Jira admin settings. The ID is shown next to the transition.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Create Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"required": true,
			"description": "The key of the property being added, also known as the name of the property. Set this to the same value as the `key` defined in the request body.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Create Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Workflow Name",
			"name": "workflowName",
			"required": true,
			"description": "The name of the workflow that the transition belongs to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "workflowName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Create Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Workflow Mode",
			"name": "workflowMode",
			"description": "The workflow status. Set to *live* for inactive workflows or *draft* for draft workflows. Active workflows cannot be edited.",
			"default": "live",
			"type": "options",
			"options": [
				{
					"name": "Live",
					"value": "live"
				},
				{
					"name": "Draft",
					"value": "draft"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "workflowMode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Create Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the transition property.",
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
						"Workflow Transition Properties"
					],
					"operation": [
						"Create Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "",
			"description": "The key of the transition property. Also known as the name of the transition property.",
			"routing": {
				"send": {
					"property": "key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Create Workflow Transition Property"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "",
			"description": "The value of the transition property.",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Create Workflow Transition Property"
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
						"Workflow Transition Properties"
					],
					"operation": [
						"Create Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/workflow/transitions/{transitionId}/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Update Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Transition ID",
			"name": "transitionId",
			"required": true,
			"description": "The ID of the transition. To get the ID, view the workflow in text mode in the Jira admin settings. The ID is shown next to the transition.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Update Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"required": true,
			"description": "The key of the property being updated, also known as the name of the property. Set this to the same value as the `key` defined in the request body.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Update Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Workflow Name",
			"name": "workflowName",
			"required": true,
			"description": "The name of the workflow that the transition belongs to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "workflowName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Update Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Workflow Mode",
			"name": "workflowMode",
			"description": "The workflow status. Set to `live` for inactive workflows or `draft` for draft workflows. Active workflows cannot be edited.",
			"default": "live",
			"type": "options",
			"options": [
				{
					"name": "Live",
					"value": "live"
				},
				{
					"name": "Draft",
					"value": "draft"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "workflowMode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Update Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the transition property.",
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
						"Workflow Transition Properties"
					],
					"operation": [
						"Update Workflow Transition Property"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "",
			"description": "The key of the transition property. Also known as the name of the transition property.",
			"routing": {
				"send": {
					"property": "key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Update Workflow Transition Property"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "",
			"description": "The value of the transition property.",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Properties"
					],
					"operation": [
						"Update Workflow Transition Property"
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
						"Workflow Transition Properties"
					],
					"operation": [
						"Update Workflow Transition Property"
					]
				}
			}
		},
];
