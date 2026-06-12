import type { INodeProperties } from 'n8n-workflow';

export const workflowStatusesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Statuses"
					]
				}
			},
			"options": [
				{
					"name": "Get Statuses",
					"value": "Get Statuses",
					"action": "Get all statuses",
					"description": "Returns a list of all statuses associated with active workflows.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/status"
						}
					}
				},
				{
					"name": "Get Status",
					"value": "Get Status",
					"action": "Get status",
					"description": "Returns a status. The status must be associated with an active workflow to be returned.\n\nIf a name is used on more than one status, only the status found first is returned. Therefore, identifying the status by its ID may be preferable.\n\nThis operation can be accessed anonymously.\n\n[Permissions](#permissions) required: None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/status/{{$parameter[\"idOrName\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Statuses"
					],
					"operation": [
						"Get Statuses"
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
						"Workflow Statuses"
					],
					"operation": [
						"Get Statuses"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/status/{idOrName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Statuses"
					],
					"operation": [
						"Get Status"
					]
				}
			}
		},
		{
			"displayName": "ID Or Name",
			"name": "idOrName",
			"required": true,
			"description": "The ID or name of the status.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Statuses"
					],
					"operation": [
						"Get Status"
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
						"Workflow Statuses"
					],
					"operation": [
						"Get Status"
					]
				}
			}
		},
];
