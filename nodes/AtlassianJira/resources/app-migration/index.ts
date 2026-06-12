import type { INodeProperties } from 'n8n-workflow';

export const appMigrationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					]
				}
			},
			"options": [
				{
					"name": "App Issue Field Value Update Resource Update Issue Fields Put",
					"value": "App Issue Field Value Update Resource Update Issue Fields Put",
					"action": "Bulk update custom field value",
					"description": "Updates the value of a custom field added by Connect apps on one or more issues.\nThe values of up to 200 custom fields can be updated.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/atlassian-connect/1/migration/field"
						}
					}
				},
				{
					"name": "Migration Resource Update Entity Properties Value Put",
					"value": "Migration Resource Update Entity Properties Value Put",
					"action": "Bulk update entity properties",
					"description": "Updates the values of multiple entity properties for an object, up to 50 updates per request. This operation is for use by Connect apps during app migration.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/atlassian-connect/1/migration/properties/{{$parameter[\"entityType\"]}}"
						}
					}
				},
				{
					"name": "Migration Resource Workflow Rule Search Post",
					"value": "Migration Resource Workflow Rule Search Post",
					"action": "Get workflow transition rule configurations",
					"description": "Returns configurations for workflow transition rules migrated from server to cloud and owned by the calling Connect app.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/atlassian-connect/1/migration/workflow/rule/search"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /rest/atlassian-connect/1/migration/field",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					],
					"operation": [
						"App Issue Field Value Update Resource Update Issue Fields Put"
					]
				}
			}
		},
		{
			"displayName": "Atlassian Transfer ID",
			"name": "Atlassian-Transfer-Id",
			"required": true,
			"description": "The ID of the transfer.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Atlassian-Transfer-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					],
					"operation": [
						"App Issue Field Value Update Resource Update Issue Fields Put"
					]
				}
			}
		},
		{
			"displayName": "Update Value List",
			"name": "updateValueList",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The list of custom field update details.",
			"routing": {
				"send": {
					"property": "updateValueList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					],
					"operation": [
						"App Issue Field Value Update Resource Update Issue Fields Put"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/atlassian-connect/1/migration/properties/{entityType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					],
					"operation": [
						"Migration Resource Update Entity Properties Value Put"
					]
				}
			}
		},
		{
			"displayName": "Atlassian Transfer ID",
			"name": "Atlassian-Transfer-Id",
			"required": true,
			"description": "The app migration transfer ID.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Atlassian-Transfer-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					],
					"operation": [
						"Migration Resource Update Entity Properties Value Put"
					]
				}
			}
		},
		{
			"displayName": "Entity Type",
			"name": "entityType",
			"required": true,
			"description": "The type indicating the object that contains the entity properties.",
			"default": "IssueProperty",
			"type": "options",
			"options": [
				{
					"name": "Issue Property",
					"value": "IssueProperty"
				},
				{
					"name": "Comment Property",
					"value": "CommentProperty"
				},
				{
					"name": "Dashboard Item Property",
					"value": "DashboardItemProperty"
				},
				{
					"name": "Issue Type Property",
					"value": "IssueTypeProperty"
				},
				{
					"name": "Project Property",
					"value": "ProjectProperty"
				},
				{
					"name": "User Property",
					"value": "UserProperty"
				},
				{
					"name": "Worklog Property",
					"value": "WorklogProperty"
				},
				{
					"name": "Board Property",
					"value": "BoardProperty"
				},
				{
					"name": "Sprint Property",
					"value": "SprintProperty"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					],
					"operation": [
						"Migration Resource Update Entity Properties Value Put"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"entityId\": 123,\n  \"key\": \"mykey\",\n  \"value\": \"newValue\"\n}",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					],
					"operation": [
						"Migration Resource Update Entity Properties Value Put"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/atlassian-connect/1/migration/workflow/rule/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					],
					"operation": [
						"Migration Resource Workflow Rule Search Post"
					]
				}
			}
		},
		{
			"displayName": "Atlassian Transfer ID",
			"name": "Atlassian-Transfer-Id",
			"required": true,
			"description": "The app migration transfer ID.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Atlassian-Transfer-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					],
					"operation": [
						"Migration Resource Workflow Rule Search Post"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"type": "string",
			"default": "transition",
			"description": "Use expand to include additional information in the response. This parameter accepts `transition` which, for each rule, returns information about the transition the rule is assigned to.",
			"routing": {
				"send": {
					"property": "expand",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					],
					"operation": [
						"Migration Resource Workflow Rule Search Post"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rule Ids",
			"name": "ruleIds",
			"type": "json",
			"default": "[\n  \"55d44f1d-c859-42e5-9c27-2c5ec3f340b1\"\n]",
			"description": "The list of workflow rule IDs.",
			"routing": {
				"send": {
					"property": "ruleIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					],
					"operation": [
						"Migration Resource Workflow Rule Search Post"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workflow Entity ID",
			"name": "workflowEntityId",
			"type": "string",
			"default": "a498d711-685d-428d-8c3e-bc03bb450ea7",
			"description": "The workflow ID.",
			"routing": {
				"send": {
					"property": "workflowEntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"App Migration"
					],
					"operation": [
						"Migration Resource Workflow Rule Search Post"
					]
				}
			}
		},
];
