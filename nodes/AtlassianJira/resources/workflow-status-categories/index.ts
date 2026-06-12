import type { INodeProperties } from 'n8n-workflow';

export const workflowStatusCategoriesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Status Categories"
					]
				}
			},
			"options": [
				{
					"name": "Get Status Categories",
					"value": "Get Status Categories",
					"action": "Get all status categories",
					"description": "Returns a list of all status categories.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/statuscategory"
						}
					}
				},
				{
					"name": "Get Status Category",
					"value": "Get Status Category",
					"action": "Get status category",
					"description": "Returns a status category. Status categories provided a mechanism for categorizing [statuses](#api-rest-api-3-status-idOrName-get).\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/statuscategory/{{$parameter[\"idOrKey\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/statuscategory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Status Categories"
					],
					"operation": [
						"Get Status Categories"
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
						"Workflow Status Categories"
					],
					"operation": [
						"Get Status Categories"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/statuscategory/{idOrKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Status Categories"
					],
					"operation": [
						"Get Status Category"
					]
				}
			}
		},
		{
			"displayName": "ID Or Key",
			"name": "idOrKey",
			"required": true,
			"description": "The ID or key of the status category.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Status Categories"
					],
					"operation": [
						"Get Status Category"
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
						"Workflow Status Categories"
					],
					"operation": [
						"Get Status Category"
					]
				}
			}
		},
];
