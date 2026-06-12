import type { INodeProperties } from 'n8n-workflow';

export const projectEmailDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Project Email"
					]
				}
			},
			"options": [
				{
					"name": "Get Project Email",
					"value": "Get Project Email",
					"action": "Get project's sender email",
					"description": "Returns the [project's sender email address](https://confluence.atlassian.com/x/dolKLg).\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectId\"]}}/email"
						}
					}
				},
				{
					"name": "Update Project Email",
					"value": "Update Project Email",
					"action": "Set project's sender email",
					"description": "Sets the [project's sender email address](https://confluence.atlassian.com/x/dolKLg).\n\nIf `emailAddress` is an empty string, the default email address is restored.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/project/{{$parameter[\"projectId\"]}}/email"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/project/{projectId}/email",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Email"
					],
					"operation": [
						"Get Project Email"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Email"
					],
					"operation": [
						"Get Project Email"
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
						"Project Email"
					],
					"operation": [
						"Get Project Email"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/project/{projectId}/email",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Email"
					],
					"operation": [
						"Update Project Email"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Email"
					],
					"operation": [
						"Update Project Email"
					]
				}
			}
		},
		{
			"displayName": "Email Address",
			"name": "emailAddress",
			"type": "string",
			"default": "",
			"description": "The email address.",
			"routing": {
				"send": {
					"property": "emailAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Email"
					],
					"operation": [
						"Update Project Email"
					]
				}
			}
		},
		{
			"displayName": "Email Address Status",
			"name": "emailAddressStatus",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "When using a custom domain, the status of the email address.",
			"routing": {
				"send": {
					"property": "emailAddressStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Email"
					],
					"operation": [
						"Update Project Email"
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
						"Project Email"
					],
					"operation": [
						"Update Project Email"
					]
				}
			}
		},
];
