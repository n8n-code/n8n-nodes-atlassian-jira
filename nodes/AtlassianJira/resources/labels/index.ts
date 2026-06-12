import type { INodeProperties } from 'n8n-workflow';

export const labelsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					]
				}
			},
			"options": [
				{
					"name": "Get All Labels",
					"value": "Get All Labels",
					"action": "Get all labels",
					"description": "Returns a [paginated](#pagination) list of labels.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/label"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/label",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Get All Labels"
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
						"Labels"
					],
					"operation": [
						"Get All Labels"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 1000,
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
						"Labels"
					],
					"operation": [
						"Get All Labels"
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
						"Labels"
					],
					"operation": [
						"Get All Labels"
					]
				}
			}
		},
];
