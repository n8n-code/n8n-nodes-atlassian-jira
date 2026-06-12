import type { INodeProperties } from 'n8n-workflow';

export const dynamicModulesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Dynamic Modules"
					]
				}
			},
			"options": [
				{
					"name": "Dynamic Modules Resource Remove Modules Delete",
					"value": "Dynamic Modules Resource Remove Modules Delete",
					"action": "Remove modules",
					"description": "Remove all or a list of modules registered by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/atlassian-connect/1/app/module/dynamic"
						}
					}
				},
				{
					"name": "Dynamic Modules Resource Get Modules Get",
					"value": "Dynamic Modules Resource Get Modules Get",
					"action": "Get modules",
					"description": "Returns all modules registered dynamically by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/atlassian-connect/1/app/module/dynamic"
						}
					}
				},
				{
					"name": "Dynamic Modules Resource Register Modules Post",
					"value": "Dynamic Modules Resource Register Modules Post",
					"action": "Register modules",
					"description": "Registers a list of modules.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/atlassian-connect/1/app/module/dynamic"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /rest/atlassian-connect/1/app/module/dynamic",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dynamic Modules"
					],
					"operation": [
						"Dynamic Modules Resource Remove Modules Delete"
					]
				}
			}
		},
		{
			"displayName": "Module Key",
			"name": "moduleKey",
			"description": "The key of the module to remove. To include multiple module keys, provide multiple copies of this parameter.\nFor example, `moduleKey=dynamic-attachment-entity-property&moduleKey=dynamic-select-field`.\nNonexistent keys are ignored.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "moduleKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dynamic Modules"
					],
					"operation": [
						"Dynamic Modules Resource Remove Modules Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/atlassian-connect/1/app/module/dynamic",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dynamic Modules"
					],
					"operation": [
						"Dynamic Modules Resource Get Modules Get"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/atlassian-connect/1/app/module/dynamic",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dynamic Modules"
					],
					"operation": [
						"Dynamic Modules Resource Register Modules Post"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Modules",
			"name": "modules",
			"type": "json",
			"default": "[\n  {\n    \"description\": {\n      \"value\": \"field with team\"\n    },\n    \"extractions\": [\n      {\n        \"name\": \"categoryName\",\n        \"path\": \"category\",\n        \"type\": \"text\"\n      }\n    ],\n    \"key\": \"team-field\",\n    \"name\": {\n      \"value\": \"Team\"\n    },\n    \"type\": \"single_select\"\n  }\n]",
			"description": "A list of app modules in the same format as the `modules` property in the\n[app descriptor](https://developer.atlassian.com/cloud/jira/platform/app-descriptor/).",
			"routing": {
				"send": {
					"property": "modules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dynamic Modules"
					],
					"operation": [
						"Dynamic Modules Resource Register Modules Post"
					]
				}
			}
		},
];
