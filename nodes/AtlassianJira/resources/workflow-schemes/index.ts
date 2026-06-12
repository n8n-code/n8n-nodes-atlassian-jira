import type { INodeProperties } from 'n8n-workflow';

export const workflowSchemesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					]
				}
			},
			"options": [
				{
					"name": "Get All Workflow Schemes",
					"value": "Get All Workflow Schemes",
					"action": "Get all workflow schemes",
					"description": "Returns a [paginated](#pagination) list of all workflow schemes, not including draft workflow schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/workflowscheme"
						}
					}
				},
				{
					"name": "Create Workflow Scheme",
					"value": "Create Workflow Scheme",
					"action": "Create workflow scheme",
					"description": "Creates a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/workflowscheme"
						}
					}
				},
				{
					"name": "Delete Workflow Scheme",
					"value": "Delete Workflow Scheme",
					"action": "Delete workflow scheme",
					"description": "Deletes a workflow scheme. Note that a workflow scheme cannot be deleted if it is active (that is, being used by at least one project).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Workflow Scheme",
					"value": "Get Workflow Scheme",
					"action": "Get workflow scheme",
					"description": "Returns a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Workflow Scheme",
					"value": "Update Workflow Scheme",
					"action": "Update workflow scheme",
					"description": "Updates a workflow scheme, including the name, default workflow, issue type to project mappings, and more. If the workflow scheme is active (that is, being used by at least one project), then a draft workflow scheme is created or updated instead, provided that `updateDraftIfNeeded` is set to `true`.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Delete Default Workflow",
					"value": "Delete Default Workflow",
					"action": "Delete default workflow",
					"description": "Resets the default workflow for a workflow scheme. That is, the default workflow is set to Jira's system workflow (the *jira* workflow).\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` and a draft workflow scheme is created or updated with the default workflow reset. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/default"
						}
					}
				},
				{
					"name": "Get Default Workflow",
					"value": "Get Default Workflow",
					"action": "Get default workflow",
					"description": "Returns the default workflow for a workflow scheme. The default workflow is the workflow that is assigned any issue types that have not been mapped to any other workflow. The default workflow has *All Unassigned Issue Types* listed in its issue types for the workflow scheme in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/default"
						}
					}
				},
				{
					"name": "Update Default Workflow",
					"value": "Update Default Workflow",
					"action": "Update default workflow",
					"description": "Sets the default workflow for a workflow scheme.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` in the request object and a draft workflow scheme is created or updated with the new default workflow. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/default"
						}
					}
				},
				{
					"name": "Delete Workflow Scheme Issue Type",
					"value": "Delete Workflow Scheme Issue Type",
					"action": "Delete workflow for issue type in workflow scheme",
					"description": "Deletes the issue type-workflow mapping for an issue type in a workflow scheme.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` and a draft workflow scheme is created or updated with the issue type-workflow mapping deleted. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/issuetype/{{$parameter[\"issueType\"]}}"
						}
					}
				},
				{
					"name": "Get Workflow Scheme Issue Type",
					"value": "Get Workflow Scheme Issue Type",
					"action": "Get workflow for issue type in workflow scheme",
					"description": "Returns the issue type-workflow mapping for an issue type in a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/issuetype/{{$parameter[\"issueType\"]}}"
						}
					}
				},
				{
					"name": "Set Workflow Scheme Issue Type",
					"value": "Set Workflow Scheme Issue Type",
					"action": "Set workflow for issue type in workflow scheme",
					"description": "Sets the workflow for an issue type in a workflow scheme.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` in the request body and a draft workflow scheme is created or updated with the new issue type-workflow mapping. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/issuetype/{{$parameter[\"issueType\"]}}"
						}
					}
				},
				{
					"name": "Delete Workflow Mapping",
					"value": "Delete Workflow Mapping",
					"action": "Delete issue types for workflow in workflow scheme",
					"description": "Deletes the workflow-issue type mapping for a workflow in a workflow scheme.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` and a draft workflow scheme is created or updated with the workflow-issue type mapping deleted. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/workflow"
						}
					}
				},
				{
					"name": "Get Workflow",
					"value": "Get Workflow",
					"action": "Get issue types for workflows in workflow scheme",
					"description": "Returns the workflow-issue type mappings for a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/workflow"
						}
					}
				},
				{
					"name": "Update Workflow Mapping",
					"value": "Update Workflow Mapping",
					"action": "Set issue types for workflow in workflow scheme",
					"description": "Sets the issue types for a workflow in a workflow scheme. The workflow can also be set as the default workflow for the workflow scheme. Unmapped issues types are mapped to the default workflow.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` in the request body and a draft workflow scheme is created or updated with the new workflow-issue types mappings. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/workflow"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/workflowscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get All Workflow Schemes"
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
						"Workflow Schemes"
					],
					"operation": [
						"Get All Workflow Schemes"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 50,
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
						"Workflow Schemes"
					],
					"operation": [
						"Get All Workflow Schemes"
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
						"Workflow Schemes"
					],
					"operation": [
						"Get All Workflow Schemes"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/workflowscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Default Workflow",
			"name": "defaultWorkflow",
			"type": "string",
			"default": "",
			"description": "The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.",
			"routing": {
				"send": {
					"property": "defaultWorkflow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the workflow scheme.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Draft",
			"name": "draft",
			"type": "boolean",
			"default": true,
			"description": "Whether the workflow scheme is a draft or not.",
			"routing": {
				"send": {
					"property": "draft",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "The ID of the workflow scheme.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Mappings",
			"name": "issueTypeMappings",
			"type": "json",
			"default": "{}",
			"description": "The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.",
			"routing": {
				"send": {
					"property": "issueTypeMappings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Types",
			"name": "issueTypes",
			"type": "json",
			"default": "{}",
			"description": "The issue types available in Jira.",
			"routing": {
				"send": {
					"property": "issueTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Last Modified",
			"name": "lastModified",
			"type": "string",
			"default": "",
			"description": "The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.",
			"routing": {
				"send": {
					"property": "lastModified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Last Modified User",
			"name": "lastModifiedUser",
			"type": "json",
			"default": "{\n  \"applicationRoles\": {\n    \"items\": [\n      {\n        \"defaultGroups\": [\n          null\n        ],\n        \"defaultGroupsDetails\": [\n          {}\n        ],\n        \"groupDetails\": [\n          {}\n        ],\n        \"groups\": [\n          null\n        ]\n      }\n    ],\n    \"pagingCallback\": {}\n  },\n  \"avatarUrls\": {},\n  \"groups\": {\n    \"items\": [\n      {}\n    ],\n    \"pagingCallback\": {}\n  }\n}",
			"description": "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "lastModifiedUser",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Original Default Workflow",
			"name": "originalDefaultWorkflow",
			"type": "string",
			"default": "",
			"description": "For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.",
			"routing": {
				"send": {
					"property": "originalDefaultWorkflow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Original Issue Type Mappings",
			"name": "originalIssueTypeMappings",
			"type": "json",
			"default": "{}",
			"description": "For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.",
			"routing": {
				"send": {
					"property": "originalIssueTypeMappings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "self",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Update Draft If Needed",
			"name": "updateDraftIfNeeded",
			"type": "boolean",
			"default": true,
			"description": "Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.",
			"routing": {
				"send": {
					"property": "updateDraftIfNeeded",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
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
						"Workflow Schemes"
					],
					"operation": [
						"Create Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/workflowscheme/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme. Find this ID by editing the desired workflow scheme in Jira. The ID is shown in the URL as `schemeId`. For example, *schemeId=10301*.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Scheme"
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
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/workflowscheme/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme. Find this ID by editing the desired workflow scheme in Jira. The ID is shown in the URL as `schemeId`. For example, *schemeId=10301*.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Return Draft If Exists",
			"name": "returnDraftIfExists",
			"description": "Returns the workflow scheme's draft rather than scheme itself, if set to true. If the workflow scheme does not have a draft, then the workflow scheme is returned.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "returnDraftIfExists",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow Scheme"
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
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/workflowscheme/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme. Find this ID by editing the desired workflow scheme in Jira. The ID is shown in the URL as `schemeId`. For example, *schemeId=10301*.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Default Workflow",
			"name": "defaultWorkflow",
			"type": "string",
			"default": "",
			"description": "The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.",
			"routing": {
				"send": {
					"property": "defaultWorkflow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the workflow scheme.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Draft",
			"name": "draft",
			"type": "boolean",
			"default": true,
			"description": "Whether the workflow scheme is a draft or not.",
			"routing": {
				"send": {
					"property": "draft",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "The ID of the workflow scheme.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Mappings",
			"name": "issueTypeMappings",
			"type": "json",
			"default": "{}",
			"description": "The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.",
			"routing": {
				"send": {
					"property": "issueTypeMappings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Types",
			"name": "issueTypes",
			"type": "json",
			"default": "{}",
			"description": "The issue types available in Jira.",
			"routing": {
				"send": {
					"property": "issueTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Last Modified",
			"name": "lastModified",
			"type": "string",
			"default": "",
			"description": "The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.",
			"routing": {
				"send": {
					"property": "lastModified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Last Modified User",
			"name": "lastModifiedUser",
			"type": "json",
			"default": "{\n  \"applicationRoles\": {\n    \"items\": [\n      {\n        \"defaultGroups\": [\n          null\n        ],\n        \"defaultGroupsDetails\": [\n          {}\n        ],\n        \"groupDetails\": [\n          {}\n        ],\n        \"groups\": [\n          null\n        ]\n      }\n    ],\n    \"pagingCallback\": {}\n  },\n  \"avatarUrls\": {},\n  \"groups\": {\n    \"items\": [\n      {}\n    ],\n    \"pagingCallback\": {}\n  }\n}",
			"description": "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "lastModifiedUser",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Original Default Workflow",
			"name": "originalDefaultWorkflow",
			"type": "string",
			"default": "",
			"description": "For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.",
			"routing": {
				"send": {
					"property": "originalDefaultWorkflow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Original Issue Type Mappings",
			"name": "originalIssueTypeMappings",
			"type": "json",
			"default": "{}",
			"description": "For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.",
			"routing": {
				"send": {
					"property": "originalIssueTypeMappings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "self",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Update Draft If Needed",
			"name": "updateDraftIfNeeded",
			"type": "boolean",
			"default": true,
			"description": "Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.",
			"routing": {
				"send": {
					"property": "updateDraftIfNeeded",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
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
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/workflowscheme/{id}/default",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "Update Draft If Needed",
			"name": "updateDraftIfNeeded",
			"description": "Set to true to create or update the draft of a workflow scheme and delete the mapping from the draft, when the workflow scheme cannot be edited. Defaults to `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateDraftIfNeeded",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Default Workflow"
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
						"Workflow Schemes"
					],
					"operation": [
						"Delete Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/workflowscheme/{id}/default",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "Return Draft If Exists",
			"name": "returnDraftIfExists",
			"description": "Set to `true` to return the default workflow for the workflow scheme's draft rather than scheme itself. If the workflow scheme does not have a draft, then the default workflow for the workflow scheme is returned.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "returnDraftIfExists",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Default Workflow"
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
						"Workflow Schemes"
					],
					"operation": [
						"Get Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/workflowscheme/{id}/default",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "Update Draft If Needed",
			"name": "updateDraftIfNeeded",
			"type": "boolean",
			"default": true,
			"description": "Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.",
			"routing": {
				"send": {
					"property": "updateDraftIfNeeded",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Default Workflow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workflow",
			"name": "workflow",
			"type": "string",
			"default": "",
			"description": "The name of the workflow to set as the default workflow.",
			"routing": {
				"send": {
					"property": "workflow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Default Workflow"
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
						"Workflow Schemes"
					],
					"operation": [
						"Update Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/workflowscheme/{id}/issuetype/{issueType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Issue Type",
			"name": "issueType",
			"required": true,
			"description": "The ID of the issue type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Update Draft If Needed",
			"name": "updateDraftIfNeeded",
			"description": "Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateDraftIfNeeded",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Scheme Issue Type"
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
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/workflowscheme/{id}/issuetype/{issueType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Issue Type",
			"name": "issueType",
			"required": true,
			"description": "The ID of the issue type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Return Draft If Exists",
			"name": "returnDraftIfExists",
			"description": "Returns the mapping from the workflow scheme's draft rather than the workflow scheme, if set to true. If no draft exists, the mapping from the workflow scheme is returned.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "returnDraftIfExists",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow Scheme Issue Type"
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
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/workflowscheme/{id}/issuetype/{issueType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Set Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Set Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Issue Type",
			"name": "issueType",
			"required": true,
			"description": "The ID of the issue type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Set Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Issue Type",
			"name": "issueType",
			"type": "string",
			"default": "",
			"description": "The ID of the issue type. Not required if updating the issue type-workflow mapping.",
			"routing": {
				"send": {
					"property": "issueType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Set Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Update Draft If Needed",
			"name": "updateDraftIfNeeded",
			"type": "boolean",
			"default": true,
			"description": "Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.",
			"routing": {
				"send": {
					"property": "updateDraftIfNeeded",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Set Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Workflow",
			"name": "workflow",
			"type": "string",
			"default": "",
			"description": "The name of the workflow.",
			"routing": {
				"send": {
					"property": "workflow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Set Workflow Scheme Issue Type"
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
						"Workflow Schemes"
					],
					"operation": [
						"Set Workflow Scheme Issue Type"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/workflowscheme/{id}/workflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "Workflow Name",
			"name": "workflowName",
			"required": true,
			"description": "The name of the workflow.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "workflowName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "Update Draft If Needed",
			"name": "updateDraftIfNeeded",
			"description": "Set to true to create or update the draft of a workflow scheme and delete the mapping from the draft, when the workflow scheme cannot be edited. Defaults to `false`.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateDraftIfNeeded",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Mapping"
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
						"Workflow Schemes"
					],
					"operation": [
						"Delete Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/workflowscheme/{id}/workflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow"
					]
				}
			}
		},
		{
			"displayName": "Workflow Name",
			"name": "workflowName",
			"description": "The name of a workflow in the scheme. Limits the results to the workflow-issue type mapping for the specified workflow.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "workflowName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow"
					]
				}
			}
		},
		{
			"displayName": "Return Draft If Exists",
			"name": "returnDraftIfExists",
			"description": "Returns the mapping from the workflow scheme's draft rather than the workflow scheme, if set to true. If no draft exists, the mapping from the workflow scheme is returned.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "returnDraftIfExists",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow"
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
						"Workflow Schemes"
					],
					"operation": [
						"Get Workflow"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/workflowscheme/{id}/workflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "Workflow Name",
			"name": "workflowName",
			"required": true,
			"description": "The name of the workflow.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "workflowName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "Default Mapping",
			"name": "defaultMapping",
			"type": "boolean",
			"default": true,
			"description": "Whether the workflow is the default workflow for the workflow scheme.",
			"routing": {
				"send": {
					"property": "defaultMapping",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "Issue Types",
			"name": "issueTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of issue type IDs.",
			"routing": {
				"send": {
					"property": "issueTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "Update Draft If Needed",
			"name": "updateDraftIfNeeded",
			"type": "boolean",
			"default": true,
			"description": "Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.",
			"routing": {
				"send": {
					"property": "updateDraftIfNeeded",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "Workflow",
			"name": "workflow",
			"type": "string",
			"default": "",
			"description": "The name of the workflow. Optional if updating the workflow-issue types mapping.",
			"routing": {
				"send": {
					"property": "workflow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Mapping"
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
						"Workflow Schemes"
					],
					"operation": [
						"Update Workflow Mapping"
					]
				}
			}
		},
];
