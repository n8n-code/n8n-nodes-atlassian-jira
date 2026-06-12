import type { INodeProperties } from 'n8n-workflow';

export const licenseMetricsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"License Metrics"
					]
				}
			},
			"options": [
				{
					"name": "Get Approximate License Count",
					"value": "Get Approximate License Count",
					"action": "Get approximate license count",
					"description": "Returns the total approximate user account across all jira licenced application keys. Please note this information is cached with a 7-day lifecycle and could be stale at the time of call.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/license/approximateLicenseCount"
						}
					}
				},
				{
					"name": "Get Approximate Application License Count",
					"value": "Get Approximate Application License Count",
					"action": "Get approximate application license count",
					"description": "Returns the total approximate user account for a specific `jira licence application key`. Please note this information is cached with a 7-day lifecycle and could be stale at the time of call.\n\n#### Application Key ####\n\nAn application key represents a specific version of Jira. See \\{@link ApplicationKey\\} for details\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/license/approximateLicenseCount/product/{{$parameter[\"applicationKey\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/license/approximateLicenseCount",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"License Metrics"
					],
					"operation": [
						"Get Approximate License Count"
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
						"License Metrics"
					],
					"operation": [
						"Get Approximate License Count"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/license/approximateLicenseCount/product/{applicationKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"License Metrics"
					],
					"operation": [
						"Get Approximate Application License Count"
					]
				}
			}
		},
		{
			"displayName": "Application Key",
			"name": "applicationKey",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"License Metrics"
					],
					"operation": [
						"Get Approximate Application License Count"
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
						"License Metrics"
					],
					"operation": [
						"Get Approximate Application License Count"
					]
				}
			}
		},
];
