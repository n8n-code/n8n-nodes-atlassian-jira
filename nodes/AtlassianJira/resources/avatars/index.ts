import type { INodeProperties } from 'n8n-workflow';

export const avatarsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					]
				}
			},
			"options": [
				{
					"name": "Get All System Avatars",
					"value": "Get All System Avatars",
					"action": "Get system avatars by type",
					"description": "Returns a list of system avatar details by owner type, where the owner types are issue type, project, or user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/avatar/{{$parameter[\"type\"]}}/system"
						}
					}
				},
				{
					"name": "Get Avatars",
					"value": "Get Avatars",
					"action": "Get avatars",
					"description": "Returns the system and custom avatars for a project or issue type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  for custom project avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the avatar belongs to.\n *  for custom issue type avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the issue type is used in.\n *  for system avatars, none.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/universal_avatar/type/{{$parameter[\"type\"]}}/owner/{{$parameter[\"entityId\"]}}"
						}
					}
				},
				{
					"name": "Store Avatar",
					"value": "Store Avatar",
					"action": "Load avatar",
					"description": "Loads a custom avatar for a project or issue type.\n\nSpecify the avatar's local file location in the body of the request. Also, include the following headers:\n\n *  `X-Atlassian-Token: no-check` To prevent XSRF protection blocking the request, for more information see [Special Headers](#special-request-headers).\n *  `Content-Type: image/image type` Valid image types are JPEG, GIF, or PNG.\n\nFor example:  \n`curl --request POST `\n\n`--user email@example.com:<api_token> `\n\n`--header 'X-Atlassian-Token: no-check' `\n\n`--header 'Content-Type: image/< image_type>' `\n\n`--data-binary \"<@/path/to/file/with/your/avatar>\" `\n\n`--url 'https://your-domain.atlassian.net/rest/api/3/universal_avatar/type/{type}/owner/{entityId}'`\n\nThe avatar is cropped to a square. If no crop parameters are specified, the square originates at the top left of the image. The length of the square's sides is set to the smaller of the height or width of the image.\n\nThe cropped image is then used to create avatars of 16x16, 24x24, 32x32, and 48x48 in size.\n\nAfter creating the avatar use:\n\n *  [Update issue type](#api-rest-api-3-issuetype-id-put) to set it as the issue type's displayed avatar.\n *  [Set project avatar](#api-rest-api-3-project-projectIdOrKey-avatar-put) to set it as the project's displayed avatar.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/universal_avatar/type/{{$parameter[\"type\"]}}/owner/{{$parameter[\"entityId\"]}}"
						}
					}
				},
				{
					"name": "Delete Avatar",
					"value": "Delete Avatar",
					"action": "Delete avatar",
					"description": "Deletes an avatar from a project or issue type.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/universal_avatar/type/{{$parameter[\"type\"]}}/owner/{{$parameter[\"owningObjectId\"]}}/avatar/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Avatar Image By Type",
					"value": "Get Avatar Image By Type",
					"action": "Get avatar image by type",
					"description": "Returns the default project or issue type avatar image.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/universal_avatar/view/type/{{$parameter[\"type\"]}}"
						}
					}
				},
				{
					"name": "Get Avatar Image By ID",
					"value": "Get Avatar Image By ID",
					"action": "Get avatar image by ID",
					"description": "Returns a project or issue type avatar image by ID.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  For system avatars, none.\n *  For custom project avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the avatar belongs to.\n *  For custom issue type avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the issue type is used in.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/universal_avatar/view/type/{{$parameter[\"type\"]}}/avatar/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Avatar Image By Owner",
					"value": "Get Avatar Image By Owner",
					"action": "Get avatar image by owner",
					"description": "Returns the avatar image for a project or issue type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  For system avatars, none.\n *  For custom project avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the avatar belongs to.\n *  For custom issue type avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the issue type is used in.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/universal_avatar/view/type/{{$parameter[\"type\"]}}/owner/{{$parameter[\"entityId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/avatar/{type}/system",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get All System Avatars"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"required": true,
			"description": "The avatar type.",
			"default": "project",
			"type": "options",
			"options": [
				{
					"name": "Issuetype",
					"value": "issuetype"
				},
				{
					"name": "Project",
					"value": "project"
				},
				{
					"name": "User",
					"value": "user"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get All System Avatars"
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
						"Avatars"
					],
					"operation": [
						"Get All System Avatars"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/universal_avatar/type/{type}/owner/{entityId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatars"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"required": true,
			"description": "The avatar type.",
			"default": "project",
			"type": "options",
			"options": [
				{
					"name": "Project",
					"value": "project"
				},
				{
					"name": "Issuetype",
					"value": "issuetype"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatars"
					]
				}
			}
		},
		{
			"displayName": "Entity ID",
			"name": "entityId",
			"required": true,
			"description": "The ID of the item the avatar is associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatars"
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
						"Avatars"
					],
					"operation": [
						"Get Avatars"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/universal_avatar/type/{type}/owner/{entityId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Store Avatar"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"required": true,
			"description": "The avatar type.",
			"default": "project",
			"type": "options",
			"options": [
				{
					"name": "Project",
					"value": "project"
				},
				{
					"name": "Issuetype",
					"value": "issuetype"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Store Avatar"
					]
				}
			}
		},
		{
			"displayName": "Entity ID",
			"name": "entityId",
			"required": true,
			"description": "The ID of the item the avatar is associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Store Avatar"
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
						"Avatars"
					],
					"operation": [
						"Store Avatar"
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
						"Avatars"
					],
					"operation": [
						"Store Avatar"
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
						"Avatars"
					],
					"operation": [
						"Store Avatar"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/universal_avatar/type/{type}/owner/{entityId}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Store Avatar"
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
						"Avatars"
					],
					"operation": [
						"Store Avatar"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/universal_avatar/type/{type}/owner/{owningObjectId}/avatar/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Delete Avatar"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"required": true,
			"description": "The avatar type.",
			"default": "project",
			"type": "options",
			"options": [
				{
					"name": "Project",
					"value": "project"
				},
				{
					"name": "Issuetype",
					"value": "issuetype"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Delete Avatar"
					]
				}
			}
		},
		{
			"displayName": "Owning Object ID",
			"name": "owningObjectId",
			"required": true,
			"description": "The ID of the item the avatar is associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Delete Avatar"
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
						"Avatars"
					],
					"operation": [
						"Delete Avatar"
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
						"Avatars"
					],
					"operation": [
						"Delete Avatar"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/universal_avatar/view/type/{type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By Type"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"required": true,
			"description": "The icon type of the avatar.",
			"default": "issuetype",
			"type": "options",
			"options": [
				{
					"name": "Issuetype",
					"value": "issuetype"
				},
				{
					"name": "Project",
					"value": "project"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By Type"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "The size of the avatar image. If not provided the default size is returned.",
			"default": "xsmall",
			"type": "options",
			"options": [
				{
					"name": "Xsmall",
					"value": "xsmall"
				},
				{
					"name": "Small",
					"value": "small"
				},
				{
					"name": "Medium",
					"value": "medium"
				},
				{
					"name": "Large",
					"value": "large"
				},
				{
					"name": "Xlarge",
					"value": "xlarge"
				}
			],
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
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By Type"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "The format to return the avatar image in. If not provided the original content format is returned.",
			"default": "png",
			"type": "options",
			"options": [
				{
					"name": "Png",
					"value": "png"
				},
				{
					"name": "Svg",
					"value": "svg"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By Type"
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
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By Type"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/universal_avatar/view/type/{type}/avatar/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By ID"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"required": true,
			"description": "The icon type of the avatar.",
			"default": "issuetype",
			"type": "options",
			"options": [
				{
					"name": "Issuetype",
					"value": "issuetype"
				},
				{
					"name": "Project",
					"value": "project"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By ID"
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
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By ID"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "The size of the avatar image. If not provided the default size is returned.",
			"default": "xsmall",
			"type": "options",
			"options": [
				{
					"name": "Xsmall",
					"value": "xsmall"
				},
				{
					"name": "Small",
					"value": "small"
				},
				{
					"name": "Medium",
					"value": "medium"
				},
				{
					"name": "Large",
					"value": "large"
				},
				{
					"name": "Xlarge",
					"value": "xlarge"
				}
			],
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
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By ID"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "The format to return the avatar image in. If not provided the original content format is returned.",
			"default": "png",
			"type": "options",
			"options": [
				{
					"name": "Png",
					"value": "png"
				},
				{
					"name": "Svg",
					"value": "svg"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By ID"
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
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/universal_avatar/view/type/{type}/owner/{entityId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By Owner"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"required": true,
			"description": "The icon type of the avatar.",
			"default": "issuetype",
			"type": "options",
			"options": [
				{
					"name": "Issuetype",
					"value": "issuetype"
				},
				{
					"name": "Project",
					"value": "project"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By Owner"
					]
				}
			}
		},
		{
			"displayName": "Entity ID",
			"name": "entityId",
			"required": true,
			"description": "The ID of the project or issue type the avatar belongs to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By Owner"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "The size of the avatar image. If not provided the default size is returned.",
			"default": "xsmall",
			"type": "options",
			"options": [
				{
					"name": "Xsmall",
					"value": "xsmall"
				},
				{
					"name": "Small",
					"value": "small"
				},
				{
					"name": "Medium",
					"value": "medium"
				},
				{
					"name": "Large",
					"value": "large"
				},
				{
					"name": "Xlarge",
					"value": "xlarge"
				}
			],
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
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By Owner"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "The format to return the avatar image in. If not provided the original content format is returned.",
			"default": "png",
			"type": "options",
			"options": [
				{
					"name": "Png",
					"value": "png"
				},
				{
					"name": "Svg",
					"value": "svg"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By Owner"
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
						"Avatars"
					],
					"operation": [
						"Get Avatar Image By Owner"
					]
				}
			}
		},
];
