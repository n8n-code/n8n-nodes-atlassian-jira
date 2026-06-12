import type { INodeProperties } from 'n8n-workflow';

export const instanceInformationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Instance Information"
					]
				}
			},
			"options": [
				{
					"name": "Get License",
					"value": "Get License",
					"action": "Get license",
					"description": "Returns licensing information about the Jira instance.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/instance/license"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/instance/license",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instance Information"
					],
					"operation": [
						"Get License"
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
						"Instance Information"
					],
					"operation": [
						"Get License"
					]
				}
			}
		},
];
