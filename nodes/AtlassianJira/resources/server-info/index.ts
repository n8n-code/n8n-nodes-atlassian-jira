import type { INodeProperties } from 'n8n-workflow';

export const serverInfoDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Server Info"
					]
				}
			},
			"options": [
				{
					"name": "Get Server Info",
					"value": "Get Server Info",
					"action": "Get Jira instance info",
					"description": "Returns information about the Jira instance.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/serverInfo"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/serverInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Server Info"
					],
					"operation": [
						"Get Server Info"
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
						"Server Info"
					],
					"operation": [
						"Get Server Info"
					]
				}
			}
		},
];
