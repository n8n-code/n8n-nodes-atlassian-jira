import type { INodeProperties } from 'n8n-workflow';

export const issueTypeSchemesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					]
				}
			},
			"options": [
				{
					"name": "Get All Issue Type Schemes",
					"value": "Get All Issue Type Schemes",
					"action": "Get all issue type schemes",
					"description": "Returns a [paginated](#pagination) list of issue type schemes.\n\nOnly issue type schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetypescheme"
						}
					}
				},
				{
					"name": "Create Issue Type Scheme",
					"value": "Create Issue Type Scheme",
					"action": "Create issue type scheme",
					"description": "Creates an issue type scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issuetypescheme"
						}
					}
				},
				{
					"name": "Get Issue Type Schemes Mapping",
					"value": "Get Issue Type Schemes Mapping",
					"action": "Get issue type scheme items",
					"description": "Returns a [paginated](#pagination) list of issue type scheme items.\n\nOnly issue type scheme items used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetypescheme/mapping"
						}
					}
				},
				{
					"name": "Get Issue Type Scheme For Projects",
					"value": "Get Issue Type Scheme For Projects",
					"action": "Get issue type schemes for projects",
					"description": "Returns a [paginated](#pagination) list of issue type schemes and, for each issue type scheme, a list of the projects that use it.\n\nOnly issue type schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetypescheme/project"
						}
					}
				},
				{
					"name": "Assign Issue Type Scheme To Project",
					"value": "Assign Issue Type Scheme To Project",
					"action": "Assign issue type scheme to project",
					"description": "Assigns an issue type scheme to a project.\n\nIf any issues in the project are assigned issue types not present in the new scheme, the operation will fail. To complete the assignment those issues must be updated to use issue types in the new scheme.\n\nIssue type schemes can only be assigned to classic projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issuetypescheme/project"
						}
					}
				},
				{
					"name": "Delete Issue Type Scheme",
					"value": "Delete Issue Type Scheme",
					"action": "Delete issue type scheme",
					"description": "Deletes an issue type scheme.\n\nOnly issue type schemes used in classic projects can be deleted.\n\nAny projects assigned to the scheme are reassigned to the default issue type scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issuetypescheme/{{$parameter[\"issueTypeSchemeId\"]}}"
						}
					}
				},
				{
					"name": "Update Issue Type Scheme",
					"value": "Update Issue Type Scheme",
					"action": "Update issue type scheme",
					"description": "Updates an issue type scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issuetypescheme/{{$parameter[\"issueTypeSchemeId\"]}}"
						}
					}
				},
				{
					"name": "Add Issue Types To Issue Type Scheme",
					"value": "Add Issue Types To Issue Type Scheme",
					"action": "Add issue types to issue type scheme",
					"description": "Adds issue types to an issue type scheme.\n\nThe added issue types are appended to the issue types list.\n\nIf any of the issue types exist in the issue type scheme, the operation fails and no issue types are added.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issuetypescheme/{{$parameter[\"issueTypeSchemeId\"]}}/issuetype"
						}
					}
				},
				{
					"name": "Reorder Issue Types In Issue Type Scheme",
					"value": "Reorder Issue Types In Issue Type Scheme",
					"action": "Change order of issue types",
					"description": "Changes the order of issue types in an issue type scheme.\n\nThe request body parameters must meet the following requirements:\n\n *  all of the issue types must belong to the issue type scheme.\n *  either `after` or `position` must be provided.\n *  the issue type in `after` must not be in the issue type list.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issuetypescheme/{{$parameter[\"issueTypeSchemeId\"]}}/issuetype/move"
						}
					}
				},
				{
					"name": "Remove Issue Type From Issue Type Scheme",
					"value": "Remove Issue Type From Issue Type Scheme",
					"action": "Remove issue type from issue type scheme",
					"description": "Removes an issue type from an issue type scheme.\n\nThis operation cannot remove:\n\n *  any issue type used by issues.\n *  any issue types from the default issue type scheme.\n *  the last standard issue type from an issue type scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issuetypescheme/{{$parameter[\"issueTypeSchemeId\"]}}/issuetype/{{$parameter[\"issueTypeId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/issuetypescheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Get All Issue Type Schemes"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get All Issue Type Schemes"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get All Issue Type Schemes"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "The list of issue type schemes IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.",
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get All Issue Type Schemes"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "[Order](#ordering) the results by a field:\n\n *  `name` Sorts by issue type scheme name.\n *  `id` Sorts by issue type scheme ID.",
			"default": "id",
			"type": "options",
			"options": [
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
				},
				{
					"name": "ID",
					"value": "id"
				},
				{
					"name": "ID",
					"value": "-id"
				},
				{
					"name": "ID",
					"value": "+id"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get All Issue Type Schemes"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `projects` For each issue type schemes, returns information about the projects the issue type scheme is assigned to.\n *  `issueTypes` For each issue type schemes, returns information about the issueTypes the issue type scheme have.",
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get All Issue Type Schemes"
					]
				}
			}
		},
		{
			"displayName": "Query String",
			"name": "queryString",
			"description": "String used to perform a case-insensitive partial match with issue type scheme name.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "queryString",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Get All Issue Type Schemes"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get All Issue Type Schemes"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issuetypescheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Create Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "Default Issue Type ID",
			"name": "defaultIssueTypeId",
			"type": "string",
			"default": "",
			"description": "The ID of the default issue type of the issue type scheme. This ID must be included in `issueTypeIds`.",
			"routing": {
				"send": {
					"property": "defaultIssueTypeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Create Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the issue type scheme. The maximum length is 4000 characters.",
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
						"Issue Type Schemes"
					],
					"operation": [
						"Create Issue Type Scheme"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Issue Type Ids",
			"name": "issueTypeIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of issue types IDs of the issue type scheme. At least one standard issue type ID is required.",
			"routing": {
				"send": {
					"property": "issueTypeIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Create Issue Type Scheme"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.",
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
						"Issue Type Schemes"
					],
					"operation": [
						"Create Issue Type Scheme"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Create Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issuetypescheme/mapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Get Issue Type Schemes Mapping"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get Issue Type Schemes Mapping"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get Issue Type Schemes Mapping"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Scheme ID",
			"name": "issueTypeSchemeId",
			"description": "The list of issue type scheme IDs. To include multiple IDs, provide an ampersand-separated list. For example, `issueTypeSchemeId=10000&issueTypeSchemeId=10001`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "issueTypeSchemeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Get Issue Type Schemes Mapping"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get Issue Type Schemes Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issuetypescheme/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Get Issue Type Scheme For Projects"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get Issue Type Scheme For Projects"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get Issue Type Scheme For Projects"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The list of project IDs. To include multiple project IDs, provide an ampersand-separated list. For example, `projectId=10000&projectId=10001`.",
			"default": "[\n  null\n]",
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get Issue Type Scheme For Projects"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Get Issue Type Scheme For Projects"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issuetypescheme/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Assign Issue Type Scheme To Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Issue Type Scheme ID",
			"name": "issueTypeSchemeId",
			"type": "string",
			"default": "",
			"description": "The ID of the issue type scheme.",
			"routing": {
				"send": {
					"property": "issueTypeSchemeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Assign Issue Type Scheme To Project"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Assign Issue Type Scheme To Project"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Assign Issue Type Scheme To Project"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/issuetypescheme/{issueTypeSchemeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Delete Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Scheme ID",
			"name": "issueTypeSchemeId",
			"required": true,
			"description": "The ID of the issue type scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Delete Issue Type Scheme"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Delete Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issuetypescheme/{issueTypeSchemeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Update Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Scheme ID",
			"name": "issueTypeSchemeId",
			"required": true,
			"description": "The ID of the issue type scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Update Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "Default Issue Type ID",
			"name": "defaultIssueTypeId",
			"type": "string",
			"default": "",
			"description": "The ID of the default issue type of the issue type scheme.",
			"routing": {
				"send": {
					"property": "defaultIssueTypeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Update Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the issue type scheme. The maximum length is 4000 characters.",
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
						"Issue Type Schemes"
					],
					"operation": [
						"Update Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.",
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
						"Issue Type Schemes"
					],
					"operation": [
						"Update Issue Type Scheme"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Update Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issuetypescheme/{issueTypeSchemeId}/issuetype",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Add Issue Types To Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Scheme ID",
			"name": "issueTypeSchemeId",
			"required": true,
			"description": "The ID of the issue type scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Add Issue Types To Issue Type Scheme"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Issue Type Ids",
			"name": "issueTypeIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of issue type IDs.",
			"routing": {
				"send": {
					"property": "issueTypeIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Add Issue Types To Issue Type Scheme"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Add Issue Types To Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issuetypescheme/{issueTypeSchemeId}/issuetype/move",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Reorder Issue Types In Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Scheme ID",
			"name": "issueTypeSchemeId",
			"required": true,
			"description": "The ID of the issue type scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Reorder Issue Types In Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "After",
			"name": "after",
			"type": "string",
			"default": "",
			"description": "The ID of the issue type to place the moved issue types after. Required if `position` isn't provided.",
			"routing": {
				"send": {
					"property": "after",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Reorder Issue Types In Issue Type Scheme"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Issue Type Ids",
			"name": "issueTypeIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of the issue type IDs to move. The order of the issue type IDs in the list is the order they are given after the move.",
			"routing": {
				"send": {
					"property": "issueTypeIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Reorder Issue Types In Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"type": "options",
			"default": "First",
			"description": "The position the issue types should be moved to. Required if `after` isn't provided.",
			"options": [
				{
					"name": "First",
					"value": "First"
				},
				{
					"name": "Last",
					"value": "Last"
				}
			],
			"routing": {
				"send": {
					"property": "position",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Reorder Issue Types In Issue Type Scheme"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Reorder Issue Types In Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/issuetypescheme/{issueTypeSchemeId}/issuetype/{issueTypeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Remove Issue Type From Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Scheme ID",
			"name": "issueTypeSchemeId",
			"required": true,
			"description": "The ID of the issue type scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Remove Issue Type From Issue Type Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type ID",
			"name": "issueTypeId",
			"required": true,
			"description": "The ID of the issue type.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Schemes"
					],
					"operation": [
						"Remove Issue Type From Issue Type Scheme"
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
						"Issue Type Schemes"
					],
					"operation": [
						"Remove Issue Type From Issue Type Scheme"
					]
				}
			}
		},
];
