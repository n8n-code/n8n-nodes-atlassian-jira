import type { INodeProperties } from 'n8n-workflow';

export const issueCustomFieldConfigurationAppsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Configuration Apps"
					]
				}
			},
			"options": [
				{
					"name": "Get Custom Field Configuration",
					"value": "Get Custom Field Configuration",
					"action": "Get custom field configurations",
					"description": "Returns a [paginated](#pagination) list of configurations for a custom field created by a [Forge app](https://developer.atlassian.com/platform/forge/).\n\nThe result can be filtered by one of these criteria:\n\n *  `id`.\n *  `fieldContextId`.\n *  `issueId`.\n *  `projectKeyOrId` and `issueTypeId`.\n\nOtherwise, all configurations are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the Forge app that created the custom field.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/app/field/{{$parameter[\"fieldIdOrKey\"]}}/context/configuration"
						}
					}
				},
				{
					"name": "Update Custom Field Configuration",
					"value": "Update Custom Field Configuration",
					"action": "Update custom field configurations",
					"description": "Update the configuration for contexts of a custom field created by a [Forge app](https://developer.atlassian.com/platform/forge/).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the Forge app that created the custom field.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/app/field/{{$parameter[\"fieldIdOrKey\"]}}/context/configuration"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/app/field/{fieldIdOrKey}/context/configuration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Get Custom Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "Field ID Or Key",
			"name": "fieldIdOrKey",
			"required": true,
			"description": "The ID or key of the custom field, for example `customfield_10000`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Get Custom Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "The list of configuration IDs. To include multiple configurations, separate IDs with an ampersand: `id=10000&id=10001`. Can't be provided with `fieldContextId`, `issueId`, `projectKeyOrId`, or `issueTypeId`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Get Custom Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "Field Context ID",
			"name": "fieldContextId",
			"description": "The list of field context IDs. To include multiple field contexts, separate IDs with an ampersand: `fieldContextId=10000&fieldContextId=10001`. Can't be provided with `id`, `issueId`, `projectKeyOrId`, or `issueTypeId`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "fieldContextId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Get Custom Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "Issue ID",
			"name": "issueId",
			"description": "The ID of the issue to filter results by. If the issue doesn't exist, an empty list is returned. Can't be provided with `projectKeyOrId`, or `issueTypeId`.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "issueId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Get Custom Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "Project Key Or ID",
			"name": "projectKeyOrId",
			"description": "The ID or key of the project to filter results by. Must be provided with `issueTypeId`. Can't be provided with `issueId`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "projectKeyOrId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Get Custom Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "Issue Type ID",
			"name": "issueTypeId",
			"description": "The ID of the issue type to filter results by. Must be provided with `projectKeyOrId`. Can't be provided with `issueId`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "issueTypeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Get Custom Field Configuration"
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
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Get Custom Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 100,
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
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Get Custom Field Configuration"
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
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Get Custom Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/app/field/{fieldIdOrKey}/context/configuration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Update Custom Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "Field ID Or Key",
			"name": "fieldIdOrKey",
			"required": true,
			"description": "The ID or key of the custom field, for example `customfield_10000`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Update Custom Field Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Configurations",
			"name": "configurations",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The list of custom field configuration details.",
			"routing": {
				"send": {
					"property": "configurations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Update Custom Field Configuration"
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
						"Issue Custom Field Configuration Apps"
					],
					"operation": [
						"Update Custom Field Configuration"
					]
				}
			}
		},
];
