import type { INodeProperties } from 'n8n-workflow';

export const workflowSchemeProjectAssociationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Project Associations"
					]
				}
			},
			"options": [
				{
					"name": "Get Workflow Scheme Project Associations",
					"value": "Get Workflow Scheme Project Associations",
					"action": "Get workflow scheme project associations",
					"description": "Returns a list of the workflow schemes associated with a list of projects. Each returned workflow scheme includes a list of the requested projects associated with it. Any team-managed or non-existent projects in the request are ignored and no errors are returned.\n\nIf the project is associated with the `Default Workflow Scheme` no ID is returned. This is because the way the `Default Workflow Scheme` is stored means it has no ID.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/workflowscheme/project"
						}
					}
				},
				{
					"name": "Assign Scheme To Project",
					"value": "Assign Scheme To Project",
					"action": "Assign workflow scheme to project",
					"description": "Assigns a workflow scheme to a project. This operation is performed only when there are no issues in the project.\n\nWorkflow schemes can only be assigned to classic projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/workflowscheme/project"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/workflowscheme/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Project Associations"
					],
					"operation": [
						"Get Workflow Scheme Project Associations"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The ID of a project to return the workflow schemes for. To include multiple projects, provide an ampersand-Jim: oneseparated list. For example, `projectId=10000&projectId=10001`.",
			"default": "[\n  10010\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "projectId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Project Associations"
					],
					"operation": [
						"Get Workflow Scheme Project Associations"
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
						"Workflow Scheme Project Associations"
					],
					"operation": [
						"Get Workflow Scheme Project Associations"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/workflowscheme/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Project Associations"
					],
					"operation": [
						"Assign Scheme To Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project ID",
			"name": "projectId",
			"type": "string",
			"default": "",
			"description": "The ID of the project.",
			"routing": {
				"send": {
					"property": "projectId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Project Associations"
					],
					"operation": [
						"Assign Scheme To Project"
					]
				}
			}
		},
		{
			"displayName": "Workflow Scheme ID",
			"name": "workflowSchemeId",
			"type": "string",
			"default": "",
			"description": "The ID of the workflow scheme. If the workflow scheme ID is `null`, the operation assigns the default workflow scheme.",
			"routing": {
				"send": {
					"property": "workflowSchemeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Project Associations"
					],
					"operation": [
						"Assign Scheme To Project"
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
						"Workflow Scheme Project Associations"
					],
					"operation": [
						"Assign Scheme To Project"
					]
				}
			}
		},
];
