import type { INodeProperties } from 'n8n-workflow';

export const issueCustomFieldValuesAppsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Values Apps"
					]
				}
			},
			"options": [
				{
					"name": "Update Multiple Custom Field Values",
					"value": "Update Multiple Custom Field Values",
					"action": "Update custom fields",
					"description": "Updates the value of one or more custom fields on one or more issues. Combinations of custom field and issue should be unique within the request. Custom fields can only be updated by the Forge app that created them.\n\n**[Permissions](#permissions) required:** Only the app that created the custom field can update its values with this operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/app/field/value"
						}
					}
				},
				{
					"name": "Update Custom Field Value",
					"value": "Update Custom Field Value",
					"action": "Update custom field value",
					"description": "Updates the value of a custom field on one or more issues. Custom fields can only be updated by the Forge app that created them.\n\n**[Permissions](#permissions) required:** Only the app that created the custom field can update its values with this operation.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/app/field/{{$parameter[\"fieldIdOrKey\"]}}/value"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /rest/api/3/app/field/value",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Values Apps"
					],
					"operation": [
						"Update Multiple Custom Field Values"
					]
				}
			}
		},
		{
			"displayName": "Generate Changelog",
			"name": "generateChangelog",
			"description": "Whether to generate a changelog for this update.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "generateChangelog",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Values Apps"
					],
					"operation": [
						"Update Multiple Custom Field Values"
					]
				}
			}
		},
		{
			"displayName": "Updates",
			"name": "updates",
			"type": "json",
			"default": "[\n  {\n    \"issueIds\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "updates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Values Apps"
					],
					"operation": [
						"Update Multiple Custom Field Values"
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
						"Issue Custom Field Values Apps"
					],
					"operation": [
						"Update Multiple Custom Field Values"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/app/field/{fieldIdOrKey}/value",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Values Apps"
					],
					"operation": [
						"Update Custom Field Value"
					]
				}
			}
		},
		{
			"displayName": "Field ID Or Key",
			"name": "fieldIdOrKey",
			"required": true,
			"description": "The ID or key of the custom field. For example, `customfield_10010`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Values Apps"
					],
					"operation": [
						"Update Custom Field Value"
					]
				}
			}
		},
		{
			"displayName": "Generate Changelog",
			"name": "generateChangelog",
			"description": "Whether to generate a changelog for this update.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "generateChangelog",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Values Apps"
					],
					"operation": [
						"Update Custom Field Value"
					]
				}
			}
		},
		{
			"displayName": "Updates",
			"name": "updates",
			"type": "json",
			"default": "[\n  {\n    \"issueIds\": [\n      null\n    ]\n  }\n]",
			"description": "The list of custom field update details.",
			"routing": {
				"send": {
					"property": "updates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Values Apps"
					],
					"operation": [
						"Update Custom Field Value"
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
						"Issue Custom Field Values Apps"
					],
					"operation": [
						"Update Custom Field Value"
					]
				}
			}
		},
];
