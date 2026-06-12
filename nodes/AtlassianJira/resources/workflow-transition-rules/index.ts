import type { INodeProperties } from 'n8n-workflow';

export const workflowTransitionRulesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Rules"
					]
				}
			},
			"options": [
				{
					"name": "Get Workflow Transition Rule Configurations",
					"value": "Get Workflow Transition Rule Configurations",
					"action": "Get workflow transition rule configurations",
					"description": "Returns a [paginated](#pagination) list of workflows with transition rules. The workflows can be filtered to return only those containing workflow transition rules:\n\n *  of one or more transition rule types, such as [workflow post functions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-post-function/).\n *  matching one or more transition rule keys.\n\nOnly workflows containing transition rules created by the calling Connect app are returned.\n\nDue to server-side optimizations, workflows with an empty list of rules may be returned; these workflows can be ignored.\n\n**[Permissions](#permissions) required:** Only Connect apps can use this operation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/workflow/rule/config"
						}
					}
				},
				{
					"name": "Update Workflow Transition Rule Configurations",
					"value": "Update Workflow Transition Rule Configurations",
					"action": "Update workflow transition rule configurations",
					"description": "Updates configuration of workflow transition rules. The following rule types are supported:\n\n *  [post functions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-post-function/)\n *  [conditions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-condition/)\n *  [validators](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-validator/)\n\nOnly rules created by the calling Connect app can be updated.\n\nTo assist with app migration, this operation can be used to:\n\n *  Disable a rule.\n *  Add a `tag`. Use this to filter rules in the [Get workflow transition rule configurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-rest-api-3-workflow-rule-config-get).\n\nRules are enabled if the `disabled` parameter is not provided.\n\n**[Permissions](#permissions) required:** Only Connect apps can use this operation.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/workflow/rule/config"
						}
					}
				},
				{
					"name": "Delete Workflow Transition Rule Configurations",
					"value": "Delete Workflow Transition Rule Configurations",
					"action": "Delete workflow transition rule configurations",
					"description": "Deletes workflow transition rules from one or more workflows. These rule types are supported:\n\n *  [post functions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-post-function/)\n *  [conditions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-condition/)\n *  [validators](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-validator/)\n\nOnly rules created by the calling Connect app can be deleted.\n\n**[Permissions](#permissions) required:** Only Connect apps can use this operation.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/workflow/rule/config/delete"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/workflow/rule/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Rules"
					],
					"operation": [
						"Get Workflow Transition Rule Configurations"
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
						"Workflow Transition Rules"
					],
					"operation": [
						"Get Workflow Transition Rule Configurations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 10,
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
						"Workflow Transition Rules"
					],
					"operation": [
						"Get Workflow Transition Rule Configurations"
					]
				}
			}
		},
		{
			"displayName": "Types",
			"name": "types",
			"required": true,
			"description": "The types of the transition rules to return.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "types",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Rules"
					],
					"operation": [
						"Get Workflow Transition Rule Configurations"
					]
				}
			}
		},
		{
			"displayName": "Keys",
			"name": "keys",
			"description": "The transition rule class keys, as defined in the Connect app descriptor, of the transition rules to return.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "keys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Rules"
					],
					"operation": [
						"Get Workflow Transition Rule Configurations"
					]
				}
			}
		},
		{
			"displayName": "Workflow Names",
			"name": "workflowNames",
			"description": "EXPERIMENTAL: The list of workflow names to filter by.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "workflowNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Rules"
					],
					"operation": [
						"Get Workflow Transition Rule Configurations"
					]
				}
			}
		},
		{
			"displayName": "With Tags",
			"name": "withTags",
			"description": "EXPERIMENTAL: The list of `tags` to filter by.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "withTags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Rules"
					],
					"operation": [
						"Get Workflow Transition Rule Configurations"
					]
				}
			}
		},
		{
			"displayName": "Draft",
			"name": "draft",
			"description": "EXPERIMENTAL: Whether draft or published workflows are returned. If not provided, both workflow types are returned.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "draft",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Rules"
					],
					"operation": [
						"Get Workflow Transition Rule Configurations"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts `transition`, which, for each rule, returns information about the transition the rule is assigned to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Rules"
					],
					"operation": [
						"Get Workflow Transition Rule Configurations"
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
						"Workflow Transition Rules"
					],
					"operation": [
						"Get Workflow Transition Rule Configurations"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/workflow/rule/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Rules"
					],
					"operation": [
						"Update Workflow Transition Rule Configurations"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workflows",
			"name": "workflows",
			"type": "json",
			"default": "[\n  {\n    \"conditions\": [\n      {\n        \"configuration\": {\n          \"disabled\": false\n        },\n        \"transition\": {}\n      }\n    ],\n    \"postFunctions\": [\n      {}\n    ],\n    \"validators\": [\n      {}\n    ],\n    \"workflowId\": {}\n  }\n]",
			"description": "The list of workflows with transition rules to update.",
			"routing": {
				"send": {
					"property": "workflows",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Rules"
					],
					"operation": [
						"Update Workflow Transition Rule Configurations"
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
						"Workflow Transition Rules"
					],
					"operation": [
						"Update Workflow Transition Rule Configurations"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/workflow/rule/config/delete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Rules"
					],
					"operation": [
						"Delete Workflow Transition Rule Configurations"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workflows",
			"name": "workflows",
			"type": "json",
			"default": "[\n  {\n    \"workflowId\": {},\n    \"workflowRuleIds\": [\n      null\n    ]\n  }\n]",
			"description": "The list of workflows with transition rules to delete.",
			"routing": {
				"send": {
					"property": "workflows",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Transition Rules"
					],
					"operation": [
						"Delete Workflow Transition Rule Configurations"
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
						"Workflow Transition Rules"
					],
					"operation": [
						"Delete Workflow Transition Rule Configurations"
					]
				}
			}
		},
];
