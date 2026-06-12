import type { INodeProperties } from 'n8n-workflow';

export const issueTypesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					]
				}
			},
			"options": [
				{
					"name": "Get Issue All Types",
					"value": "Get Issue All Types",
					"action": "Get all issue types for user",
					"description": "Returns all issue types.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issue types are only returned as follows:\n\n *  if the user has the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), all issue types are returned.\n *  if the user has the *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for one or more projects, the issue types associated with the projects the user has permission to browse are returned.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetype"
						}
					}
				},
				{
					"name": "Create Issue Type",
					"value": "Create Issue Type",
					"action": "Create issue type",
					"description": "Creates an issue type and adds it to the default issue type scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issuetype"
						}
					}
				},
				{
					"name": "Get Issue Types For Project",
					"value": "Get Issue Types For Project",
					"action": "Get issue types for project",
					"description": "Returns issue types for a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) in the relevant project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetype/project"
						}
					}
				},
				{
					"name": "Delete Issue Type",
					"value": "Delete Issue Type",
					"action": "Delete issue type",
					"description": "Deletes the issue type. If the issue type is in use, all uses are updated with the alternative issue type (`alternativeIssueTypeId`). A list of alternative issue types are obtained from the [Get alternative issue types](#api-rest-api-3-issuetype-id-alternatives-get) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issuetype/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Issue Type",
					"value": "Get Issue Type",
					"action": "Get issue type",
					"description": "Returns an issue type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) in a project the issue type is associated with or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetype/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Issue Type",
					"value": "Update Issue Type",
					"action": "Update issue type",
					"description": "Updates the issue type.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issuetype/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Alternative Issue Types",
					"value": "Get Alternative Issue Types",
					"action": "Get alternative issue types",
					"description": "Returns a list of issue types that can be used to replace the issue type. The alternative issue types are those assigned to the same workflow scheme, field configuration scheme, and screen scheme.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetype/{{$parameter[\"id\"]}}/alternatives"
						}
					}
				},
				{
					"name": "Create Issue Type Avatar",
					"value": "Create Issue Type Avatar",
					"action": "Load issue type avatar",
					"description": "Loads an avatar for the issue type.\n\nSpecify the avatar's local file location in the body of the request. Also, include the following headers:\n\n *  `X-Atlassian-Token: no-check` To prevent XSRF protection blocking the request, for more information see [Special Headers](#special-request-headers).\n *  `Content-Type: image/image type` Valid image types are JPEG, GIF, or PNG.\n\nFor example:  \n`curl --request POST \\ --user email@example.com:<api_token> \\ --header 'X-Atlassian-Token: no-check' \\ --header 'Content-Type: image/< image_type>' \\ --data-binary \"<@/path/to/file/with/your/avatar>\" \\ --url 'https://your-domain.atlassian.net/rest/api/3/issuetype/{issueTypeId}'This`\n\nThe avatar is cropped to a square. If no crop parameters are specified, the square originates at the top left of the image. The length of the square's sides is set to the smaller of the height or width of the image.\n\nThe cropped image is then used to create avatars of 16x16, 24x24, 32x32, and 48x48 in size.\n\nAfter creating the avatar, use [ Update issue type](#api-rest-api-3-issuetype-id-put) to set it as the issue type's displayed avatar.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issuetype/{{$parameter[\"id\"]}}/avatar2"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/issuetype",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Get Issue All Types"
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
						"Issue Types"
					],
					"operation": [
						"Get Issue All Types"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issuetype",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Create Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the issue type.",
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
						"Issue Types"
					],
					"operation": [
						"Create Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Hierarchy Level",
			"name": "hierarchyLevel",
			"type": "number",
			"default": 0,
			"description": "The hierarchy level of the issue type. Use:\n\n *  `-1` for Subtask.\n *  `0` for Base.\n\nDefaults to `0`.",
			"routing": {
				"send": {
					"property": "hierarchyLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Create Issue Type"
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
			"description": "The unique name for the issue type. The maximum length is 60 characters.",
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
						"Issue Types"
					],
					"operation": [
						"Create Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "subtask",
			"description": "Deprecated. Use `hierarchyLevel` instead. See the [deprecation notice](https://community.developer.atlassian.com/t/deprecation-of-the-epic-link-parent-link-and-other-related-fields-in-rest-apis-and-webhooks/54048) for details.\n\nWhether the issue type is `subtype` or `standard`. Defaults to `standard`.",
			"options": [
				{
					"name": "Subtask",
					"value": "subtask"
				},
				{
					"name": "Standard",
					"value": "standard"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Create Issue Type"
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
						"Issue Types"
					],
					"operation": [
						"Create Issue Type"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issuetype/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Get Issue Types For Project"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The ID of the project.",
			"default": 0,
			"type": "number",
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
						"Issue Types"
					],
					"operation": [
						"Get Issue Types For Project"
					]
				}
			}
		},
		{
			"displayName": "Level",
			"name": "level",
			"description": "The level of the issue type to filter by. Use:\n\n *  `-1` for Subtask.\n *  `0` for Base.\n *  `1` for Epic.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "level",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Get Issue Types For Project"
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
						"Issue Types"
					],
					"operation": [
						"Get Issue Types For Project"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/issuetype/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Delete Issue Type"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the issue type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Delete Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Alternative Issue Type ID",
			"name": "alternativeIssueTypeId",
			"description": "The ID of the replacement issue type.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "alternativeIssueTypeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Delete Issue Type"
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
						"Issue Types"
					],
					"operation": [
						"Delete Issue Type"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issuetype/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Get Issue Type"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the issue type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Get Issue Type"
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
						"Issue Types"
					],
					"operation": [
						"Get Issue Type"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issuetype/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Update Issue Type"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the issue type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Update Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Avatar ID",
			"name": "avatarId",
			"type": "number",
			"default": 0,
			"description": "The ID of an issue type avatar.",
			"routing": {
				"send": {
					"property": "avatarId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Update Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the issue type.",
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
						"Issue Types"
					],
					"operation": [
						"Update Issue Type"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The unique name for the issue type. The maximum length is 60 characters.",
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
						"Issue Types"
					],
					"operation": [
						"Update Issue Type"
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
						"Issue Types"
					],
					"operation": [
						"Update Issue Type"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issuetype/{id}/alternatives",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Get Alternative Issue Types"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the issue type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Get Alternative Issue Types"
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
						"Issue Types"
					],
					"operation": [
						"Get Alternative Issue Types"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issuetype/{id}/avatar2",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Create Issue Type Avatar"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the issue type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Create Issue Type Avatar"
					]
				}
			}
		},
		{
			"displayName": "X",
			"name": "x",
			"description": "The X coordinate of the top-left corner of the crop region.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "x",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Create Issue Type Avatar"
					]
				}
			}
		},
		{
			"displayName": "Y",
			"name": "y",
			"description": "The Y coordinate of the top-left corner of the crop region.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "y",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Create Issue Type Avatar"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"required": true,
			"description": "The length of each side of the crop region.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Create Issue Type Avatar"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issuetype/{id}/avatar2<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Types"
					],
					"operation": [
						"Create Issue Type Avatar"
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
						"Issue Types"
					],
					"operation": [
						"Create Issue Type Avatar"
					]
				}
			}
		},
];
