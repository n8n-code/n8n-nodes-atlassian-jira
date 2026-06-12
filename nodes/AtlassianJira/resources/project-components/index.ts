import type { INodeProperties } from 'n8n-workflow';

export const projectComponentsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					]
				}
			},
			"options": [
				{
					"name": "Create Component",
					"value": "Create Component",
					"action": "Create component",
					"description": "Creates a component. Use components to provide containers for issues within a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project in which the component is created or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/component"
						}
					}
				},
				{
					"name": "Delete Component",
					"value": "Delete Component",
					"action": "Delete component",
					"description": "Deletes a component.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the component or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/component/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Component",
					"value": "Get Component",
					"action": "Get component",
					"description": "Returns a component.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for project containing the component.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/component/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Component",
					"value": "Update Component",
					"action": "Update component",
					"description": "Updates a component. Any fields included in the request are overwritten. If `leadAccountId` is an empty string (\"\") the component lead is removed.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the component or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/component/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Component Related Issues",
					"value": "Get Component Related Issues",
					"action": "Get component issues count",
					"description": "Returns the counts of issues assigned to the component.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/component/{{$parameter[\"id\"]}}/relatedIssueCounts"
						}
					}
				},
				{
					"name": "Get Project Components Paginated",
					"value": "Get Project Components Paginated",
					"action": "Get project components paginated",
					"description": "Returns a [paginated](#pagination) list of all components in a project. See the [Get project components](#api-rest-api-3-project-projectIdOrKey-components-get) resource if you want to get a full list of versions without pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/component"
						}
					}
				},
				{
					"name": "Get Project Components",
					"value": "Get Project Components",
					"action": "Get project components",
					"description": "Returns all components in a project. See the [Get project components paginated](#api-rest-api-3-project-projectIdOrKey-component-get) resource if you want to get a full list of components with pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/components"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /rest/api/3/component",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Assignee",
			"name": "assignee",
			"type": "json",
			"default": "{\n  \"applicationRoles\": {\n    \"items\": [\n      {\n        \"defaultGroups\": [\n          null\n        ],\n        \"defaultGroupsDetails\": [\n          {}\n        ],\n        \"groupDetails\": [\n          {}\n        ],\n        \"groups\": [\n          null\n        ]\n      }\n    ],\n    \"pagingCallback\": {}\n  },\n  \"avatarUrls\": {},\n  \"groups\": {\n    \"items\": [\n      {}\n    ],\n    \"pagingCallback\": {}\n  }\n}",
			"description": "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "assignee",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Assignee Type",
			"name": "assigneeType",
			"type": "options",
			"default": "PROJECT_DEFAULT",
			"description": "The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.",
			"options": [
				{
					"name": "PROJECT DEFAULT",
					"value": "PROJECT_DEFAULT"
				},
				{
					"name": "COMPONENT LEAD",
					"value": "COMPONENT_LEAD"
				},
				{
					"name": "PROJECT LEAD",
					"value": "PROJECT_LEAD"
				},
				{
					"name": "UNASSIGNED",
					"value": "UNASSIGNED"
				}
			],
			"routing": {
				"send": {
					"property": "assigneeType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description for the component. Optional when creating or updating a component.",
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
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The unique identifier for the component.",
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
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Is Assignee Type Valid",
			"name": "isAssigneeTypeValid",
			"type": "boolean",
			"default": true,
			"description": "Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.",
			"routing": {
				"send": {
					"property": "isAssigneeTypeValid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Lead",
			"name": "lead",
			"type": "json",
			"default": "{\n  \"applicationRoles\": {\n    \"items\": [\n      {\n        \"defaultGroups\": [\n          null\n        ],\n        \"defaultGroupsDetails\": [\n          {}\n        ],\n        \"groupDetails\": [\n          {}\n        ],\n        \"groups\": [\n          null\n        ]\n      }\n    ],\n    \"pagingCallback\": {}\n  },\n  \"avatarUrls\": {},\n  \"groups\": {\n    \"items\": [\n      {}\n    ],\n    \"pagingCallback\": {}\n  }\n}",
			"description": "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "lead",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Lead Account ID",
			"name": "leadAccountId",
			"type": "string",
			"default": "",
			"description": "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
			"routing": {
				"send": {
					"property": "leadAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Lead User Name",
			"name": "leadUserName",
			"type": "string",
			"default": "",
			"description": "This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"routing": {
				"send": {
					"property": "leadUserName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.",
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
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
			"routing": {
				"send": {
					"property": "project",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"type": "number",
			"default": 0,
			"description": "The ID of the project the component is assigned to.",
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
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Real Assignee",
			"name": "realAssignee",
			"type": "json",
			"default": "{\n  \"applicationRoles\": {\n    \"items\": [\n      {\n        \"defaultGroups\": [\n          null\n        ],\n        \"defaultGroupsDetails\": [\n          {}\n        ],\n        \"groupDetails\": [\n          {}\n        ],\n        \"groups\": [\n          null\n        ]\n      }\n    ],\n    \"pagingCallback\": {}\n  },\n  \"avatarUrls\": {},\n  \"groups\": {\n    \"items\": [\n      {}\n    ],\n    \"pagingCallback\": {}\n  }\n}",
			"description": "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "realAssignee",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Real Assignee Type",
			"name": "realAssigneeType",
			"type": "options",
			"default": "PROJECT_DEFAULT",
			"description": "The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.",
			"options": [
				{
					"name": "PROJECT DEFAULT",
					"value": "PROJECT_DEFAULT"
				},
				{
					"name": "COMPONENT LEAD",
					"value": "COMPONENT_LEAD"
				},
				{
					"name": "PROJECT LEAD",
					"value": "PROJECT_LEAD"
				},
				{
					"name": "UNASSIGNED",
					"value": "UNASSIGNED"
				}
			],
			"routing": {
				"send": {
					"property": "realAssigneeType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"description": "The URL of the component.",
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
						"Project Components"
					],
					"operation": [
						"Create Component"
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
						"Project Components"
					],
					"operation": [
						"Create Component"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/component/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Delete Component"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the component.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Delete Component"
					]
				}
			}
		},
		{
			"displayName": "Move Issues To",
			"name": "moveIssuesTo",
			"description": "The ID of the component to replace the deleted component. If this value is null no replacement is made.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "moveIssuesTo",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Delete Component"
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
						"Project Components"
					],
					"operation": [
						"Delete Component"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/component/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Get Component"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the component.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Get Component"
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
						"Project Components"
					],
					"operation": [
						"Get Component"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/component/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the component.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Assignee",
			"name": "assignee",
			"type": "json",
			"default": "{\n  \"applicationRoles\": {\n    \"items\": [\n      {\n        \"defaultGroups\": [\n          null\n        ],\n        \"defaultGroupsDetails\": [\n          {}\n        ],\n        \"groupDetails\": [\n          {}\n        ],\n        \"groups\": [\n          null\n        ]\n      }\n    ],\n    \"pagingCallback\": {}\n  },\n  \"avatarUrls\": {},\n  \"groups\": {\n    \"items\": [\n      {}\n    ],\n    \"pagingCallback\": {}\n  }\n}",
			"description": "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "assignee",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Assignee Type",
			"name": "assigneeType",
			"type": "options",
			"default": "PROJECT_DEFAULT",
			"description": "The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.",
			"options": [
				{
					"name": "PROJECT DEFAULT",
					"value": "PROJECT_DEFAULT"
				},
				{
					"name": "COMPONENT LEAD",
					"value": "COMPONENT_LEAD"
				},
				{
					"name": "PROJECT LEAD",
					"value": "PROJECT_LEAD"
				},
				{
					"name": "UNASSIGNED",
					"value": "UNASSIGNED"
				}
			],
			"routing": {
				"send": {
					"property": "assigneeType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description for the component. Optional when creating or updating a component.",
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
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The unique identifier for the component.",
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
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Is Assignee Type Valid",
			"name": "isAssigneeTypeValid",
			"type": "boolean",
			"default": true,
			"description": "Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.",
			"routing": {
				"send": {
					"property": "isAssigneeTypeValid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Lead",
			"name": "lead",
			"type": "json",
			"default": "{\n  \"applicationRoles\": {\n    \"items\": [\n      {\n        \"defaultGroups\": [\n          null\n        ],\n        \"defaultGroupsDetails\": [\n          {}\n        ],\n        \"groupDetails\": [\n          {}\n        ],\n        \"groups\": [\n          null\n        ]\n      }\n    ],\n    \"pagingCallback\": {}\n  },\n  \"avatarUrls\": {},\n  \"groups\": {\n    \"items\": [\n      {}\n    ],\n    \"pagingCallback\": {}\n  }\n}",
			"description": "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "lead",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Lead Account ID",
			"name": "leadAccountId",
			"type": "string",
			"default": "",
			"description": "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
			"routing": {
				"send": {
					"property": "leadAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Lead User Name",
			"name": "leadUserName",
			"type": "string",
			"default": "",
			"description": "This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"routing": {
				"send": {
					"property": "leadUserName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.",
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
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
			"routing": {
				"send": {
					"property": "project",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"type": "number",
			"default": 0,
			"description": "The ID of the project the component is assigned to.",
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
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Real Assignee",
			"name": "realAssignee",
			"type": "json",
			"default": "{\n  \"applicationRoles\": {\n    \"items\": [\n      {\n        \"defaultGroups\": [\n          null\n        ],\n        \"defaultGroupsDetails\": [\n          {}\n        ],\n        \"groupDetails\": [\n          {}\n        ],\n        \"groups\": [\n          null\n        ]\n      }\n    ],\n    \"pagingCallback\": {}\n  },\n  \"avatarUrls\": {},\n  \"groups\": {\n    \"items\": [\n      {}\n    ],\n    \"pagingCallback\": {}\n  }\n}",
			"description": "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "realAssignee",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Real Assignee Type",
			"name": "realAssigneeType",
			"type": "options",
			"default": "PROJECT_DEFAULT",
			"description": "The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.",
			"options": [
				{
					"name": "PROJECT DEFAULT",
					"value": "PROJECT_DEFAULT"
				},
				{
					"name": "COMPONENT LEAD",
					"value": "COMPONENT_LEAD"
				},
				{
					"name": "PROJECT LEAD",
					"value": "PROJECT_LEAD"
				},
				{
					"name": "UNASSIGNED",
					"value": "UNASSIGNED"
				}
			],
			"routing": {
				"send": {
					"property": "realAssigneeType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"description": "The URL of the component.",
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
						"Project Components"
					],
					"operation": [
						"Update Component"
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
						"Project Components"
					],
					"operation": [
						"Update Component"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/component/{id}/relatedIssueCounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Get Component Related Issues"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the component.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Get Component Related Issues"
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
						"Project Components"
					],
					"operation": [
						"Get Component Related Issues"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/{projectIdOrKey}/component",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Get Project Components Paginated"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Get Project Components Paginated"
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
						"Project Components"
					],
					"operation": [
						"Get Project Components Paginated"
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
						"Project Components"
					],
					"operation": [
						"Get Project Components Paginated"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "[Order](#ordering) the results by a field:\n\n *  `description` Sorts by the component description.\n *  `issueCount` Sorts by the count of issues associated with the component.\n *  `lead` Sorts by the user key of the component's project lead.\n *  `name` Sorts by component name.",
			"default": "description",
			"type": "options",
			"options": [
				{
					"name": "Description",
					"value": "description"
				},
				{
					"name": "Description",
					"value": "-description"
				},
				{
					"name": "Description",
					"value": "+description"
				},
				{
					"name": "Issue Count",
					"value": "issueCount"
				},
				{
					"name": "Issue Count",
					"value": "-issueCount"
				},
				{
					"name": "Issue Count",
					"value": "+issueCount"
				},
				{
					"name": "Lead",
					"value": "lead"
				},
				{
					"name": "Lead",
					"value": "-lead"
				},
				{
					"name": "Lead",
					"value": "+lead"
				},
				{
					"name": "Name",
					"value": "name"
				},
				{
					"name": "Name",
					"value": "-name"
				},
				{
					"name": "Name",
					"value": "+name"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Get Project Components Paginated"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "Filter the results using a literal string. Components with a matching `name` or `description` are returned (case insensitive).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Get Project Components Paginated"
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
						"Project Components"
					],
					"operation": [
						"Get Project Components Paginated"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/{projectIdOrKey}/components",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Get Project Components"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Components"
					],
					"operation": [
						"Get Project Components"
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
						"Project Components"
					],
					"operation": [
						"Get Project Components"
					]
				}
			}
		},
];
