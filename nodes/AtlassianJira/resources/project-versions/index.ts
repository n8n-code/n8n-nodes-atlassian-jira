import type { INodeProperties } from 'n8n-workflow';

export const projectVersionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					]
				}
			},
			"options": [
				{
					"name": "Get Project Versions Paginated",
					"value": "Get Project Versions Paginated",
					"action": "Get project versions paginated",
					"description": "Returns a [paginated](#pagination) list of all versions in a project. See the [Get project versions](#api-rest-api-3-project-projectIdOrKey-versions-get) resource if you want to get a full list of versions without pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/version"
						}
					}
				},
				{
					"name": "Get Project Versions",
					"value": "Get Project Versions",
					"action": "Get project versions",
					"description": "Returns all versions in a project. The response is not paginated. Use [Get project versions paginated](#api-rest-api-3-project-projectIdOrKey-version-get) if you want to get the versions in a project with pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/versions"
						}
					}
				},
				{
					"name": "Create Version",
					"value": "Create Version",
					"action": "Create version",
					"description": "Creates a project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the version is added to.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/version"
						}
					}
				},
				{
					"name": "Get Version",
					"value": "Get Version",
					"action": "Get version",
					"description": "Returns a project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the version.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/version/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Version",
					"value": "Update Version",
					"action": "Update version",
					"description": "Updates a project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that contains the version.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/version/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Merge Versions",
					"value": "Merge Versions",
					"action": "Merge versions",
					"description": "Merges two project versions. The merge is completed by deleting the version specified in `id` and replacing any occurrences of its ID in `fixVersion` with the version ID specified in `moveIssuesTo`.\n\nConsider using [ Delete and replace version](#api-rest-api-3-version-id-removeAndSwap-post) instead. This resource supports swapping version values in `fixVersion`, `affectedVersion`, and custom fields.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that contains the version.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/version/{{$parameter[\"id\"]}}/mergeto/{{$parameter[\"moveIssuesTo\"]}}"
						}
					}
				},
				{
					"name": "Move Version",
					"value": "Move Version",
					"action": "Move version",
					"description": "Modifies the version's sequence within the project, which affects the display order of the versions in Jira.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* project permission for the project that contains the version.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/version/{{$parameter[\"id\"]}}/move"
						}
					}
				},
				{
					"name": "Get Version Related Issues",
					"value": "Get Version Related Issues",
					"action": "Get version's related issues count",
					"description": "Returns the following counts for a version:\n\n *  Number of issues where the `fixVersion` is set to the version.\n *  Number of issues where the `affectedVersion` is set to the version.\n *  Number of issues where a version custom field is set to the version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* project permission for the project that contains the version.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/version/{{$parameter[\"id\"]}}/relatedIssueCounts"
						}
					}
				},
				{
					"name": "Delete And Replace Version",
					"value": "Delete And Replace Version",
					"action": "Delete and replace version",
					"description": "Deletes a project version.\n\nAlternative versions can be provided to update issues that use the deleted version in `fixVersion`, `affectedVersion`, or any version picker custom fields. If alternatives are not provided, occurrences of `fixVersion`, `affectedVersion`, and any version picker custom field, that contain the deleted version, are cleared. Any replacement version must be in the same project as the version being deleted and cannot be the version being deleted.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that contains the version.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/version/{{$parameter[\"id\"]}}/removeAndSwap"
						}
					}
				},
				{
					"name": "Get Version Unresolved Issues",
					"value": "Get Version Unresolved Issues",
					"action": "Get version's unresolved issues count",
					"description": "Returns counts of the issues and unresolved issues for the project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* project permission for the project that contains the version.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/version/{{$parameter[\"id\"]}}/unresolvedIssueCount"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/project/{projectIdOrKey}/version",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Get Project Versions Paginated"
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
						"Project Versions"
					],
					"operation": [
						"Get Project Versions Paginated"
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
						"Project Versions"
					],
					"operation": [
						"Get Project Versions Paginated"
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
						"Project Versions"
					],
					"operation": [
						"Get Project Versions Paginated"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "[Order](#ordering) the results by a field:\n\n *  `description` Sorts by version description.\n *  `name` Sorts by version name.\n *  `releaseDate` Sorts by release date, starting with the oldest date. Versions with no release date are listed last.\n *  `sequence` Sorts by the order of appearance in the user interface.\n *  `startDate` Sorts by start date, starting with the oldest date. Versions with no start date are listed last.",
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
					"name": "Release Date",
					"value": "releaseDate"
				},
				{
					"name": "Release Date",
					"value": "-releaseDate"
				},
				{
					"name": "Release Date",
					"value": "+releaseDate"
				},
				{
					"name": "Sequence",
					"value": "sequence"
				},
				{
					"name": "Sequence",
					"value": "-sequence"
				},
				{
					"name": "Sequence",
					"value": "+sequence"
				},
				{
					"name": "Start Date",
					"value": "startDate"
				},
				{
					"name": "Start Date",
					"value": "-startDate"
				},
				{
					"name": "Start Date",
					"value": "+startDate"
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
						"Project Versions"
					],
					"operation": [
						"Get Project Versions Paginated"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "Filter the results using a literal string. Versions with matching `name` or `description` are returned (case insensitive).",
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
						"Project Versions"
					],
					"operation": [
						"Get Project Versions Paginated"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "A list of status values used to filter the results by version status. This parameter accepts a comma-separated list. The status values are `released`, `unreleased`, and `archived`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Get Project Versions Paginated"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `issuesstatus` Returns the number of issues in each status category for each version.\n *  `operations` Returns actions that can be performed on the specified version.",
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
						"Project Versions"
					],
					"operation": [
						"Get Project Versions Paginated"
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
						"Project Versions"
					],
					"operation": [
						"Get Project Versions Paginated"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/{projectIdOrKey}/versions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Get Project Versions"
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
						"Project Versions"
					],
					"operation": [
						"Get Project Versions"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts `operations`, which returns actions that can be performed on the version.",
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
						"Project Versions"
					],
					"operation": [
						"Get Project Versions"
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
						"Project Versions"
					],
					"operation": [
						"Get Project Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/version",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Archived",
			"name": "archived",
			"type": "boolean",
			"default": true,
			"description": "Indicates that the version is archived. Optional when creating or updating a version.",
			"routing": {
				"send": {
					"property": "archived",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the version. Optional when creating or updating a version.",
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
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"type": "string",
			"default": "",
			"description": "Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n\nOptional for create and update.",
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
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the version.",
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
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Issues Status For Fix Version",
			"name": "issuesStatusForFixVersion",
			"type": "json",
			"default": "{}",
			"description": "Counts of the number of issues in various statuses.",
			"routing": {
				"send": {
					"property": "issuesStatusForFixVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Move Unfixed Issues To",
			"name": "moveUnfixedIssuesTo",
			"type": "string",
			"default": "",
			"description": "The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.",
			"routing": {
				"send": {
					"property": "moveUnfixedIssuesTo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.",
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
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Operations",
			"name": "operations",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "If the expand option `operations` is used, returns the list of operations available for this version.",
			"routing": {
				"send": {
					"property": "operations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Overdue",
			"name": "overdue",
			"type": "boolean",
			"default": true,
			"description": "Indicates that the version is overdue.",
			"routing": {
				"send": {
					"property": "overdue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "Deprecated. Use `projectId`.",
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
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"type": "number",
			"default": 0,
			"description": "The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.",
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
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Release Date",
			"name": "releaseDate",
			"type": "string",
			"default": "",
			"description": "The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.",
			"routing": {
				"send": {
					"property": "releaseDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Released",
			"name": "released",
			"type": "boolean",
			"default": true,
			"description": "Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.",
			"routing": {
				"send": {
					"property": "released",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"description": "The URL of the version.",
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
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "startDate",
			"type": "string",
			"default": "",
			"description": "The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.",
			"routing": {
				"send": {
					"property": "startDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "User Release Date",
			"name": "userReleaseDate",
			"type": "string",
			"default": "",
			"description": "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
			"routing": {
				"send": {
					"property": "userReleaseDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "User Start Date",
			"name": "userStartDate",
			"type": "string",
			"default": "",
			"description": "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
			"routing": {
				"send": {
					"property": "userStartDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Create Version"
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
						"Project Versions"
					],
					"operation": [
						"Create Version"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/version/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Get Version"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the version.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Get Version"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property represents the number of issues with a status other than *to do*, *in progress*, and *done*.",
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
						"Project Versions"
					],
					"operation": [
						"Get Version"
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
						"Project Versions"
					],
					"operation": [
						"Get Version"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/version/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the version.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Archived",
			"name": "archived",
			"type": "boolean",
			"default": true,
			"description": "Indicates that the version is archived. Optional when creating or updating a version.",
			"routing": {
				"send": {
					"property": "archived",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the version. Optional when creating or updating a version.",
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
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"type": "string",
			"default": "",
			"description": "Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n\nOptional for create and update.",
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
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the version.",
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
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Issues Status For Fix Version",
			"name": "issuesStatusForFixVersion",
			"type": "json",
			"default": "{}",
			"description": "Counts of the number of issues in various statuses.",
			"routing": {
				"send": {
					"property": "issuesStatusForFixVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Move Unfixed Issues To",
			"name": "moveUnfixedIssuesTo",
			"type": "string",
			"default": "",
			"description": "The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.",
			"routing": {
				"send": {
					"property": "moveUnfixedIssuesTo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.",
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
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Operations",
			"name": "operations",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "If the expand option `operations` is used, returns the list of operations available for this version.",
			"routing": {
				"send": {
					"property": "operations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Overdue",
			"name": "overdue",
			"type": "boolean",
			"default": true,
			"description": "Indicates that the version is overdue.",
			"routing": {
				"send": {
					"property": "overdue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "Deprecated. Use `projectId`.",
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
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"type": "number",
			"default": 0,
			"description": "The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.",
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
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Release Date",
			"name": "releaseDate",
			"type": "string",
			"default": "",
			"description": "The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.",
			"routing": {
				"send": {
					"property": "releaseDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Released",
			"name": "released",
			"type": "boolean",
			"default": true,
			"description": "Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.",
			"routing": {
				"send": {
					"property": "released",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"description": "The URL of the version.",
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
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "startDate",
			"type": "string",
			"default": "",
			"description": "The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.",
			"routing": {
				"send": {
					"property": "startDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "User Release Date",
			"name": "userReleaseDate",
			"type": "string",
			"default": "",
			"description": "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
			"routing": {
				"send": {
					"property": "userReleaseDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "User Start Date",
			"name": "userStartDate",
			"type": "string",
			"default": "",
			"description": "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
			"routing": {
				"send": {
					"property": "userStartDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Update Version"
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
						"Project Versions"
					],
					"operation": [
						"Update Version"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/version/{id}/mergeto/{moveIssuesTo}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Merge Versions"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the version to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Merge Versions"
					]
				}
			}
		},
		{
			"displayName": "Move Issues To",
			"name": "moveIssuesTo",
			"required": true,
			"description": "The ID of the version to merge into.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Merge Versions"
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
						"Project Versions"
					],
					"operation": [
						"Merge Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/version/{id}/move",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Move Version"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the version to be moved.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Move Version"
					]
				}
			}
		},
		{
			"displayName": "After",
			"name": "after",
			"type": "string",
			"default": "",
			"description": "The URL (self link) of the version after which to place the moved version. Cannot be used with `position`.",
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
						"Project Versions"
					],
					"operation": [
						"Move Version"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"type": "options",
			"default": "Earlier",
			"description": "An absolute position in which to place the moved version. Cannot be used with `after`.",
			"options": [
				{
					"name": "Earlier",
					"value": "Earlier"
				},
				{
					"name": "Later",
					"value": "Later"
				},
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
						"Project Versions"
					],
					"operation": [
						"Move Version"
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
						"Project Versions"
					],
					"operation": [
						"Move Version"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/version/{id}/relatedIssueCounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Get Version Related Issues"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the version.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Get Version Related Issues"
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
						"Project Versions"
					],
					"operation": [
						"Get Version Related Issues"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/version/{id}/removeAndSwap",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Delete And Replace Version"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the version.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Delete And Replace Version"
					]
				}
			}
		},
		{
			"displayName": "Custom Field Replacement List",
			"name": "customFieldReplacementList",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "An array of custom field IDs (`customFieldId`) and version IDs (`moveTo`) to update when the fields contain the deleted version.",
			"routing": {
				"send": {
					"property": "customFieldReplacementList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Delete And Replace Version"
					]
				}
			}
		},
		{
			"displayName": "Move Affected Issues To",
			"name": "moveAffectedIssuesTo",
			"type": "number",
			"default": 0,
			"description": "The ID of the version to update `affectedVersion` to when the field contains the deleted version.",
			"routing": {
				"send": {
					"property": "moveAffectedIssuesTo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Delete And Replace Version"
					]
				}
			}
		},
		{
			"displayName": "Move Fix Issues To",
			"name": "moveFixIssuesTo",
			"type": "number",
			"default": 0,
			"description": "The ID of the version to update `fixVersion` to when the field contains the deleted version.",
			"routing": {
				"send": {
					"property": "moveFixIssuesTo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Delete And Replace Version"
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
						"Project Versions"
					],
					"operation": [
						"Delete And Replace Version"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/version/{id}/unresolvedIssueCount",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Get Version Unresolved Issues"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the version.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Versions"
					],
					"operation": [
						"Get Version Unresolved Issues"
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
						"Project Versions"
					],
					"operation": [
						"Get Version Unresolved Issues"
					]
				}
			}
		},
];
