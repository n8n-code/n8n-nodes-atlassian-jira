import type { INodeProperties } from 'n8n-workflow';

export const issueTypeScreenSchemesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					]
				}
			},
			"options": [
				{
					"name": "Get Issue Type Screen Schemes",
					"value": "Get Issue Type Screen Schemes",
					"action": "Get issue type screen schemes",
					"description": "Returns a [paginated](#pagination) list of issue type screen schemes.\n\nOnly issue type screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetypescreenscheme"
						}
					}
				},
				{
					"name": "Create Issue Type Screen Scheme",
					"value": "Create Issue Type Screen Scheme",
					"action": "Create issue type screen scheme",
					"description": "Creates an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issuetypescreenscheme"
						}
					}
				},
				{
					"name": "Get Issue Type Screen Scheme Mappings",
					"value": "Get Issue Type Screen Scheme Mappings",
					"action": "Get issue type screen scheme items",
					"description": "Returns a [paginated](#pagination) list of issue type screen scheme items.\n\nOnly issue type screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetypescreenscheme/mapping"
						}
					}
				},
				{
					"name": "Get Issue Type Screen Scheme Project Associations",
					"value": "Get Issue Type Screen Scheme Project Associations",
					"action": "Get issue type screen schemes for projects",
					"description": "Returns a [paginated](#pagination) list of issue type screen schemes and, for each issue type screen scheme, a list of the projects that use it.\n\nOnly issue type screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetypescreenscheme/project"
						}
					}
				},
				{
					"name": "Assign Issue Type Screen Scheme To Project",
					"value": "Assign Issue Type Screen Scheme To Project",
					"action": "Assign issue type screen scheme to project",
					"description": "Assigns an issue type screen scheme to a project.\n\nIssue type screen schemes can only be assigned to classic projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issuetypescreenscheme/project"
						}
					}
				},
				{
					"name": "Delete Issue Type Screen Scheme",
					"value": "Delete Issue Type Screen Scheme",
					"action": "Delete issue type screen scheme",
					"description": "Deletes an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issuetypescreenscheme/{{$parameter[\"issueTypeScreenSchemeId\"]}}"
						}
					}
				},
				{
					"name": "Update Issue Type Screen Scheme",
					"value": "Update Issue Type Screen Scheme",
					"action": "Update issue type screen scheme",
					"description": "Updates an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issuetypescreenscheme/{{$parameter[\"issueTypeScreenSchemeId\"]}}"
						}
					}
				},
				{
					"name": "Append Mappings For Issue Type Screen Scheme",
					"value": "Append Mappings For Issue Type Screen Scheme",
					"action": "Append mappings to issue type screen scheme",
					"description": "Appends issue type to screen scheme mappings to an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issuetypescreenscheme/{{$parameter[\"issueTypeScreenSchemeId\"]}}/mapping"
						}
					}
				},
				{
					"name": "Update Default Screen Scheme",
					"value": "Update Default Screen Scheme",
					"action": "Update issue type screen scheme default screen scheme",
					"description": "Updates the default screen scheme of an issue type screen scheme. The default screen scheme is used for all unmapped issue types.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issuetypescreenscheme/{{$parameter[\"issueTypeScreenSchemeId\"]}}/mapping/default"
						}
					}
				},
				{
					"name": "Remove Mappings From Issue Type Screen Scheme",
					"value": "Remove Mappings From Issue Type Screen Scheme",
					"action": "Remove mappings from issue type screen scheme",
					"description": "Removes issue type to screen scheme mappings from an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issuetypescreenscheme/{{$parameter[\"issueTypeScreenSchemeId\"]}}/mapping/remove"
						}
					}
				},
				{
					"name": "Get Projects For Issue Type Screen Scheme",
					"value": "Get Projects For Issue Type Screen Scheme",
					"action": "Get issue type screen scheme projects",
					"description": "Returns a [paginated](#pagination) list of projects associated with an issue type screen scheme.\n\nOnly company-managed projects associated with an issue type screen scheme are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetypescreenscheme/{{$parameter[\"issueTypeScreenSchemeId\"]}}/project"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/issuetypescreenscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Schemes"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Schemes"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Schemes"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "The list of issue type screen scheme IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.",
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Schemes"
					]
				}
			}
		},
		{
			"displayName": "Query String",
			"name": "queryString",
			"description": "String used to perform a case-insensitive partial match with issue type screen scheme name.",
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Schemes"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "[Order](#ordering) the results by a field:\n\n *  `name` Sorts by issue type screen scheme name.\n *  `id` Sorts by issue type screen scheme ID.",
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Schemes"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts `projects` that, for each issue type screen schemes, returns information about the projects the issue type screen scheme is assigned to.",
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Schemes"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Schemes"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issuetypescreenscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Create Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the issue type screen scheme. The maximum length is 255 characters.",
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Create Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Issue Type Mappings",
			"name": "issueTypeMappings",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The IDs of the screen schemes for the issue type IDs and *default*. A *default* entry is required to create an issue type screen scheme, it defines the mapping for all issue types without a screen scheme.",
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Create Issue Type Screen Scheme"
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
			"description": "The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.",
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Create Issue Type Screen Scheme"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Create Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issuetypescreenscheme/mapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Scheme Mappings"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Scheme Mappings"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Scheme Mappings"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Screen Scheme ID",
			"name": "issueTypeScreenSchemeId",
			"description": "The list of issue type screen scheme IDs. To include multiple issue type screen schemes, separate IDs with ampersand: `issueTypeScreenSchemeId=10000&issueTypeScreenSchemeId=10001`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "issueTypeScreenSchemeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Scheme Mappings"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Scheme Mappings"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issuetypescreenscheme/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Scheme Project Associations"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Scheme Project Associations"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Scheme Project Associations"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The list of project IDs. To include multiple projects, separate IDs with ampersand: `projectId=10000&projectId=10001`.",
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Scheme Project Associations"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Issue Type Screen Scheme Project Associations"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issuetypescreenscheme/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Assign Issue Type Screen Scheme To Project"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Screen Scheme ID",
			"name": "issueTypeScreenSchemeId",
			"type": "string",
			"default": "",
			"description": "The ID of the issue type screen scheme.",
			"routing": {
				"send": {
					"property": "issueTypeScreenSchemeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Assign Issue Type Screen Scheme To Project"
					]
				}
			}
		},
		{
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Assign Issue Type Screen Scheme To Project"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Assign Issue Type Screen Scheme To Project"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/issuetypescreenscheme/{issueTypeScreenSchemeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Delete Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Screen Scheme ID",
			"name": "issueTypeScreenSchemeId",
			"required": true,
			"description": "The ID of the issue type screen scheme.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Delete Issue Type Screen Scheme"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Delete Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issuetypescreenscheme/{issueTypeScreenSchemeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Update Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Screen Scheme ID",
			"name": "issueTypeScreenSchemeId",
			"required": true,
			"description": "The ID of the issue type screen scheme.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Update Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the issue type screen scheme. The maximum length is 255 characters.",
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Update Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.",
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Update Issue Type Screen Scheme"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Update Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issuetypescreenscheme/{issueTypeScreenSchemeId}/mapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Append Mappings For Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Screen Scheme ID",
			"name": "issueTypeScreenSchemeId",
			"required": true,
			"description": "The ID of the issue type screen scheme.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Append Mappings For Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Issue Type Mappings",
			"name": "issueTypeMappings",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The list of issue type to screen scheme mappings. A *default* entry cannot be specified because a default entry is added when an issue type screen scheme is created.",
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Append Mappings For Issue Type Screen Scheme"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Append Mappings For Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issuetypescreenscheme/{issueTypeScreenSchemeId}/mapping/default",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Update Default Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Screen Scheme ID",
			"name": "issueTypeScreenSchemeId",
			"required": true,
			"description": "The ID of the issue type screen scheme.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Update Default Screen Scheme"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Screen Scheme ID",
			"name": "screenSchemeId",
			"type": "string",
			"default": "",
			"description": "The ID of the screen scheme.",
			"routing": {
				"send": {
					"property": "screenSchemeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Update Default Screen Scheme"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Update Default Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issuetypescreenscheme/{issueTypeScreenSchemeId}/mapping/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Remove Mappings From Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Screen Scheme ID",
			"name": "issueTypeScreenSchemeId",
			"required": true,
			"description": "The ID of the issue type screen scheme.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Remove Mappings From Issue Type Screen Scheme"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Remove Mappings From Issue Type Screen Scheme"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Remove Mappings From Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issuetypescreenscheme/{issueTypeScreenSchemeId}/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Projects For Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Screen Scheme ID",
			"name": "issueTypeScreenSchemeId",
			"required": true,
			"description": "The ID of the issue type screen scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Projects For Issue Type Screen Scheme"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Projects For Issue Type Screen Scheme"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Projects For Issue Type Screen Scheme"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Projects For Issue Type Screen Scheme"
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
						"Issue Type Screen Schemes"
					],
					"operation": [
						"Get Projects For Issue Type Screen Scheme"
					]
				}
			}
		},
];
