import type { INodeProperties } from 'n8n-workflow';

export const projectFeaturesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Project Features"
					]
				}
			},
			"options": [
				{
					"name": "Get Features For Project",
					"value": "Get Features For Project",
					"action": "Get project features",
					"description": "Returns the list of features for a project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/features"
						}
					}
				},
				{
					"name": "Toggle Feature For Project",
					"value": "Toggle Feature For Project",
					"action": "Set project feature state",
					"description": "Sets the state of a project feature.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/features/{{$parameter[\"featureKey\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/project/{projectIdOrKey}/features",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Features"
					],
					"operation": [
						"Get Features For Project"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The ID or (case-sensitive) key of the project.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Features"
					],
					"operation": [
						"Get Features For Project"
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
						"Project Features"
					],
					"operation": [
						"Get Features For Project"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/project/{projectIdOrKey}/features/{featureKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Features"
					],
					"operation": [
						"Toggle Feature For Project"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The ID or (case-sensitive) key of the project.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Features"
					],
					"operation": [
						"Toggle Feature For Project"
					]
				}
			}
		},
		{
			"displayName": "Feature Key",
			"name": "featureKey",
			"required": true,
			"description": "The key of the feature.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Features"
					],
					"operation": [
						"Toggle Feature For Project"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "ENABLED",
			"description": "The feature state.",
			"options": [
				{
					"name": "ENABLED",
					"value": "ENABLED"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				},
				{
					"name": "COMING SOON",
					"value": "COMING_SOON"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Features"
					],
					"operation": [
						"Toggle Feature For Project"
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
						"Project Features"
					],
					"operation": [
						"Toggle Feature For Project"
					]
				}
			}
		},
];
