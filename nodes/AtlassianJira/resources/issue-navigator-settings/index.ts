import type { INodeProperties } from 'n8n-workflow';

export const issueNavigatorSettingsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Navigator Settings"
					]
				}
			},
			"options": [
				{
					"name": "Get Issue Navigator Default Columns",
					"value": "Get Issue Navigator Default Columns",
					"action": "Get issue navigator default columns",
					"description": "Returns the default issue navigator columns.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/settings/columns"
						}
					}
				},
				{
					"name": "Set Issue Navigator Default Columns",
					"value": "Set Issue Navigator Default Columns",
					"action": "Set issue navigator default columns",
					"description": "Sets the default issue navigator columns.\n\nThe `columns` parameter accepts a navigable field value and is expressed as HTML form data. To specify multiple columns, pass multiple `columns` parameters. For example, in curl:\n\n`curl -X PUT -d columns=summary -d columns=description https://your-domain.atlassian.net/rest/api/3/settings/columns`\n\nIf no column details are sent, then all default columns are removed.\n\nA navigable field is one that can be used as a column on the issue navigator. Find details of navigable issue columns using [Get fields](#api-rest-api-3-field-get).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/settings/columns"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/settings/columns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Navigator Settings"
					],
					"operation": [
						"Get Issue Navigator Default Columns"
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
						"Issue Navigator Settings"
					],
					"operation": [
						"Get Issue Navigator Default Columns"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/settings/columns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Navigator Settings"
					],
					"operation": [
						"Set Issue Navigator Default Columns"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/settings/columns<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Navigator Settings"
					],
					"operation": [
						"Set Issue Navigator Default Columns"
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
						"Issue Navigator Settings"
					],
					"operation": [
						"Set Issue Navigator Default Columns"
					]
				}
			}
		},
];
