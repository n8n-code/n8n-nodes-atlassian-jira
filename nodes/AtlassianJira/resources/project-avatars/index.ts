import type { INodeProperties } from 'n8n-workflow';

export const projectAvatarsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					]
				}
			},
			"options": [
				{
					"name": "Update Project Avatar",
					"value": "Update Project Avatar",
					"action": "Set project avatar",
					"description": "Sets the avatar displayed for a project.\n\nUse [Load project avatar](#api-rest-api-3-project-projectIdOrKey-avatar2-post) to store avatars against the project, before using this operation to set the displayed avatar.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/avatar"
						}
					}
				},
				{
					"name": "Delete Project Avatar",
					"value": "Delete Project Avatar",
					"action": "Delete project avatar",
					"description": "Deletes a custom avatar from a project. Note that system avatars cannot be deleted.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/avatar/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Create Project Avatar",
					"value": "Create Project Avatar",
					"action": "Load project avatar",
					"description": "Loads an avatar for a project.\n\nSpecify the avatar's local file location in the body of the request. Also, include the following headers:\n\n *  `X-Atlassian-Token: no-check` To prevent XSRF protection blocking the request, for more information see [Special Headers](#special-request-headers).\n *  `Content-Type: image/image type` Valid image types are JPEG, GIF, or PNG.\n\nFor example:  \n`curl --request POST `\n\n`--user email@example.com:<api_token> `\n\n`--header 'X-Atlassian-Token: no-check' `\n\n`--header 'Content-Type: image/< image_type>' `\n\n`--data-binary \"<@/path/to/file/with/your/avatar>\" `\n\n`--url 'https://your-domain.atlassian.net/rest/api/3/project/{projectIdOrKey}/avatar2'`\n\nThe avatar is cropped to a square. If no crop parameters are specified, the square originates at the top left of the image. The length of the square's sides is set to the smaller of the height or width of the image.\n\nThe cropped image is then used to create avatars of 16x16, 24x24, 32x32, and 48x48 in size.\n\nAfter creating the avatar use [Set project avatar](#api-rest-api-3-project-projectIdOrKey-avatar-put) to set it as the project's displayed avatar.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/avatar2"
						}
					}
				},
				{
					"name": "Get All Project Avatars",
					"value": "Get All Project Avatars",
					"action": "Get all project avatars",
					"description": "Returns all project avatars, grouped by system and custom avatars.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/avatars"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /rest/api/3/project/{projectIdOrKey}/avatar",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Update Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The ID or (case-sensitive) key of the project.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Update Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "File Name",
			"name": "fileName",
			"type": "string",
			"default": "",
			"description": "The file name of the avatar icon. Returned for system avatars.",
			"routing": {
				"send": {
					"property": "fileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Update Project Avatar"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the avatar.",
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
						"Project Avatars"
					],
					"operation": [
						"Update Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "Is Deletable",
			"name": "isDeletable",
			"type": "boolean",
			"default": true,
			"description": "Whether the avatar can be deleted.",
			"routing": {
				"send": {
					"property": "isDeletable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Update Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "Is Selected",
			"name": "isSelected",
			"type": "boolean",
			"default": true,
			"description": "Whether the avatar is used in Jira. For example, shown as a project's avatar.",
			"routing": {
				"send": {
					"property": "isSelected",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Update Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "Is System Avatar",
			"name": "isSystemAvatar",
			"type": "boolean",
			"default": true,
			"description": "Whether the avatar is a system avatar.",
			"routing": {
				"send": {
					"property": "isSystemAvatar",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Update Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"type": "string",
			"default": "",
			"description": "The owner of the avatar. For a system avatar the owner is null (and nothing is returned). For non-system avatars this is the appropriate identifier, such as the ID for a project or the account ID for a user.",
			"routing": {
				"send": {
					"property": "owner",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Update Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "Urls",
			"name": "urls",
			"type": "json",
			"default": "{}",
			"description": "The list of avatar icon URLs.",
			"routing": {
				"send": {
					"property": "urls",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Update Project Avatar"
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
						"Project Avatars"
					],
					"operation": [
						"Update Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/project/{projectIdOrKey}/avatar/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Delete Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The project ID or (case-sensitive) key.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Delete Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the avatar.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Delete Project Avatar"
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
						"Project Avatars"
					],
					"operation": [
						"Delete Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/project/{projectIdOrKey}/avatar2",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Create Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The ID or (case-sensitive) key of the project.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Create Project Avatar"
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
						"Project Avatars"
					],
					"operation": [
						"Create Project Avatar"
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
						"Project Avatars"
					],
					"operation": [
						"Create Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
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
						"Project Avatars"
					],
					"operation": [
						"Create Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/project/{projectIdOrKey}/avatar2<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Create Project Avatar"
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
						"Project Avatars"
					],
					"operation": [
						"Create Project Avatar"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/{projectIdOrKey}/avatars",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Get All Project Avatars"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The ID or (case-sensitive) key of the project.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Avatars"
					],
					"operation": [
						"Get All Project Avatars"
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
						"Project Avatars"
					],
					"operation": [
						"Get All Project Avatars"
					]
				}
			}
		},
];
