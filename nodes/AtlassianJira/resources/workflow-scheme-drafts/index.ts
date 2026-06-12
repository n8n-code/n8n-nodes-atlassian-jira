import type { INodeProperties } from 'n8n-workflow';

export const workflowSchemeDraftsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					]
				}
			},
			"options": [
				{
					"name": "Create Workflow Scheme Draft From Parent",
					"value": "Create Workflow Scheme Draft From Parent",
					"action": "Create draft workflow scheme",
					"description": "Create a draft workflow scheme from an active workflow scheme, by copying the active workflow scheme. Note that an active workflow scheme can only have one draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/createdraft"
						}
					}
				},
				{
					"name": "Delete Workflow Scheme Draft",
					"value": "Delete Workflow Scheme Draft",
					"action": "Delete draft workflow scheme",
					"description": "Deletes a draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft"
						}
					}
				},
				{
					"name": "Get Workflow Scheme Draft",
					"value": "Get Workflow Scheme Draft",
					"action": "Get draft workflow scheme",
					"description": "Returns the draft workflow scheme for an active workflow scheme. Draft workflow schemes allow changes to be made to the active workflow schemes: When an active workflow scheme is updated, a draft copy is created. The draft is modified, then the changes in the draft are copied back to the active workflow scheme. See [Configuring workflow schemes](https://confluence.atlassian.com/x/tohKLg) for more information.  \nNote that:\n\n *  Only active workflow schemes can have draft workflow schemes.\n *  An active workflow scheme can only have one draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft"
						}
					}
				},
				{
					"name": "Update Workflow Scheme Draft",
					"value": "Update Workflow Scheme Draft",
					"action": "Update draft workflow scheme",
					"description": "Updates a draft workflow scheme. If a draft workflow scheme does not exist for the active workflow scheme, then a draft is created. Note that an active workflow scheme can only have one draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft"
						}
					}
				},
				{
					"name": "Delete Draft Default Workflow",
					"value": "Delete Draft Default Workflow",
					"action": "Delete draft default workflow",
					"description": "Resets the default workflow for a workflow scheme's draft. That is, the default workflow is set to Jira's system workflow (the *jira* workflow).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft/default"
						}
					}
				},
				{
					"name": "Get Draft Default Workflow",
					"value": "Get Draft Default Workflow",
					"action": "Get draft default workflow",
					"description": "Returns the default workflow for a workflow scheme's draft. The default workflow is the workflow that is assigned any issue types that have not been mapped to any other workflow. The default workflow has *All Unassigned Issue Types* listed in its issue types for the workflow scheme in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft/default"
						}
					}
				},
				{
					"name": "Update Draft Default Workflow",
					"value": "Update Draft Default Workflow",
					"action": "Update draft default workflow",
					"description": "Sets the default workflow for a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft/default"
						}
					}
				},
				{
					"name": "Delete Workflow Scheme Draft Issue Type",
					"value": "Delete Workflow Scheme Draft Issue Type",
					"action": "Delete workflow for issue type in draft workflow scheme",
					"description": "Deletes the issue type-workflow mapping for an issue type in a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft/issuetype/{{$parameter[\"issueType\"]}}"
						}
					}
				},
				{
					"name": "Get Workflow Scheme Draft Issue Type",
					"value": "Get Workflow Scheme Draft Issue Type",
					"action": "Get workflow for issue type in draft workflow scheme",
					"description": "Returns the issue type-workflow mapping for an issue type in a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft/issuetype/{{$parameter[\"issueType\"]}}"
						}
					}
				},
				{
					"name": "Set Workflow Scheme Draft Issue Type",
					"value": "Set Workflow Scheme Draft Issue Type",
					"action": "Set workflow for issue type in draft workflow scheme",
					"description": "Sets the workflow for an issue type in a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft/issuetype/{{$parameter[\"issueType\"]}}"
						}
					}
				},
				{
					"name": "Publish Draft Workflow Scheme",
					"value": "Publish Draft Workflow Scheme",
					"action": "Publish draft workflow scheme",
					"description": "Publishes a draft workflow scheme.\n\nWhere the draft workflow includes new workflow statuses for an issue type, mappings are provided to update issues with the original workflow status to the new workflow status.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft/publish"
						}
					}
				},
				{
					"name": "Delete Draft Workflow Mapping",
					"value": "Delete Draft Workflow Mapping",
					"action": "Delete issue types for workflow in draft workflow scheme",
					"description": "Deletes the workflow-issue type mapping for a workflow in a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft/workflow"
						}
					}
				},
				{
					"name": "Get Draft Workflow",
					"value": "Get Draft Workflow",
					"action": "Get issue types for workflows in draft workflow scheme",
					"description": "Returns the workflow-issue type mappings for a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft/workflow"
						}
					}
				},
				{
					"name": "Update Draft Workflow Mapping",
					"value": "Update Draft Workflow Mapping",
					"action": "Set issue types for workflow in workflow scheme",
					"description": "Sets the issue types for a workflow in a workflow scheme's draft. The workflow can also be set as the default workflow for the draft workflow scheme. Unmapped issues types are mapped to the default workflow.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/workflowscheme/{{$parameter[\"id\"]}}/draft/workflow"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /rest/api/3/workflowscheme/{id}/createdraft",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Create Workflow Scheme Draft From Parent"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the active workflow scheme that the draft is created from.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Create Workflow Scheme Draft From Parent"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Create Workflow Scheme Draft From Parent"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/workflowscheme/{id}/draft",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Workflow Scheme Draft"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the active workflow scheme that the draft was created from.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Workflow Scheme Draft"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/workflowscheme/{id}/draft",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Workflow Scheme Draft"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the active workflow scheme that the draft was created from.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Workflow Scheme Draft"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/workflowscheme/{id}/draft",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the active workflow scheme that the draft was created from.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Workflow Scheme Draft"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/workflowscheme/{id}/draft/default",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Draft Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme that the draft belongs to.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Draft Default Workflow"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Draft Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/workflowscheme/{id}/draft/default",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Draft Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme that the draft belongs to.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Draft Default Workflow"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Draft Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/workflowscheme/{id}/draft/default",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme that the draft belongs to.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Default Workflow"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Default Workflow"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Default Workflow"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Default Workflow"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/workflowscheme/{id}/draft/issuetype/{issueType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Workflow Scheme Draft Issue Type"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme that the draft belongs to.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Workflow Scheme Draft Issue Type"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Workflow Scheme Draft Issue Type"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Workflow Scheme Draft Issue Type"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/workflowscheme/{id}/draft/issuetype/{issueType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Workflow Scheme Draft Issue Type"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme that the draft belongs to.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Workflow Scheme Draft Issue Type"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Workflow Scheme Draft Issue Type"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Workflow Scheme Draft Issue Type"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/workflowscheme/{id}/draft/issuetype/{issueType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Set Workflow Scheme Draft Issue Type"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme that the draft belongs to.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Set Workflow Scheme Draft Issue Type"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Set Workflow Scheme Draft Issue Type"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Set Workflow Scheme Draft Issue Type"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Set Workflow Scheme Draft Issue Type"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Set Workflow Scheme Draft Issue Type"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Set Workflow Scheme Draft Issue Type"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/workflowscheme/{id}/draft/publish",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Publish Draft Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme that the draft belongs to.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Publish Draft Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Validate Only",
			"name": "validateOnly",
			"description": "Whether the request only performs a validation.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "validateOnly",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Publish Draft Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "Status Mappings",
			"name": "statusMappings",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Mappings of statuses to new statuses for issue types.",
			"routing": {
				"send": {
					"property": "statusMappings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Publish Draft Workflow Scheme"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Publish Draft Workflow Scheme"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/workflowscheme/{id}/draft/workflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Draft Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme that the draft belongs to.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Draft Workflow Mapping"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Draft Workflow Mapping"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Delete Draft Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/workflowscheme/{id}/draft/workflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Draft Workflow"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme that the draft belongs to.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Draft Workflow"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Draft Workflow"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Get Draft Workflow"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/workflowscheme/{id}/draft/workflow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Workflow Mapping"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the workflow scheme that the draft belongs to.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Workflow Mapping"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Workflow Mapping"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Workflow Mapping"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Workflow Mapping"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Workflow Mapping"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Workflow Mapping"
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
						"Workflow Scheme Drafts"
					],
					"operation": [
						"Update Draft Workflow Mapping"
					]
				}
			}
		},
];
