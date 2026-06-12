import type { INodeProperties } from 'n8n-workflow';

export const issueRemoteLinksDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					]
				}
			},
			"options": [
				{
					"name": "Delete Remote Issue Link By Global ID",
					"value": "Delete Remote Issue Link By Global ID",
					"action": "Delete remote issue link by global ID",
					"description": "Deletes the remote issue link from the issue using the link's global ID. Where the global ID includes reserved URL characters these must be escaped in the request. For example, pass `system=http://www.mycompany.com/support&id=1` as `system%3Dhttp%3A%2F%2Fwww.mycompany.com%2Fsupport%26id%3D1`.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is implemented, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/remotelink"
						}
					}
				},
				{
					"name": "Get Remote Issue Links",
					"value": "Get Remote Issue Links",
					"action": "Get remote issue links",
					"description": "Returns the remote issue links for an issue. When a remote issue link global ID is provided the record with that global ID is returned, otherwise all remote issue links are returned. Where a global ID includes reserved URL characters these must be escaped in the request. For example, pass `system=http://www.mycompany.com/support&id=1` as `system%3Dhttp%3A%2F%2Fwww.mycompany.com%2Fsupport%26id%3D1`.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/remotelink"
						}
					}
				},
				{
					"name": "Create Or Update Remote Issue Link",
					"value": "Create Or Update Remote Issue Link",
					"action": "Create or update remote issue link",
					"description": "Creates or updates a remote issue link for an issue.\n\nIf a `globalId` is provided and a remote issue link with that global ID is found it is updated. Any fields without values in the request are set to null. Otherwise, the remote issue link is created.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/remotelink"
						}
					}
				},
				{
					"name": "Delete Remote Issue Link By ID",
					"value": "Delete Remote Issue Link By ID",
					"action": "Delete remote issue link by ID",
					"description": "Deletes a remote issue link from an issue.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects*, *Edit issues*, and *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/remotelink/{{$parameter[\"linkId\"]}}"
						}
					}
				},
				{
					"name": "Get Remote Issue Link By ID",
					"value": "Get Remote Issue Link By ID",
					"action": "Get remote issue link by ID",
					"description": "Returns a remote issue link for an issue.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/remotelink/{{$parameter[\"linkId\"]}}"
						}
					}
				},
				{
					"name": "Update Remote Issue Link",
					"value": "Update Remote Issue Link",
					"action": "Update remote issue link by ID",
					"description": "Updates a remote issue link for an issue.\n\nNote: Fields without values in the request are set to null.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/remotelink/{{$parameter[\"linkId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /rest/api/3/issue/{issueIdOrKey}/remotelink",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Delete Remote Issue Link By Global ID"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "10000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Delete Remote Issue Link By Global ID"
					]
				}
			}
		},
		{
			"displayName": "Global ID",
			"name": "globalId",
			"required": true,
			"description": "The global ID of a remote issue link.",
			"default": "system=http://www.mycompany.com/support&id=1",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "globalId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Delete Remote Issue Link By Global ID"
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
						"Issue Remote Links"
					],
					"operation": [
						"Delete Remote Issue Link By Global ID"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issue/{issueIdOrKey}/remotelink",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Get Remote Issue Links"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "10000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Get Remote Issue Links"
					]
				}
			}
		},
		{
			"displayName": "Global ID",
			"name": "globalId",
			"description": "The global ID of the remote issue link.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "globalId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Get Remote Issue Links"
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
						"Issue Remote Links"
					],
					"operation": [
						"Get Remote Issue Links"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issue/{issueIdOrKey}/remotelink",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Create Or Update Remote Issue Link"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Create Or Update Remote Issue Link"
					]
				}
			}
		},
		{
			"displayName": "Application",
			"name": "application",
			"type": "json",
			"default": "{}",
			"description": "The application the linked item is in.",
			"routing": {
				"send": {
					"property": "application",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Create Or Update Remote Issue Link"
					]
				}
			}
		},
		{
			"displayName": "Global ID",
			"name": "globalId",
			"type": "string",
			"default": "",
			"description": "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
			"routing": {
				"send": {
					"property": "globalId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Create Or Update Remote Issue Link"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Object",
			"name": "object",
			"type": "json",
			"default": "{\n  \"icon\": {},\n  \"status\": {\n    \"icon\": {}\n  }\n}",
			"description": "The linked item.",
			"routing": {
				"send": {
					"property": "object",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Create Or Update Remote Issue Link"
					]
				}
			}
		},
		{
			"displayName": "Relationship",
			"name": "relationship",
			"type": "string",
			"default": "",
			"description": "Description of the relationship between the issue and the linked item. If not set, the relationship description \"links to\" is used in Jira.",
			"routing": {
				"send": {
					"property": "relationship",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Create Or Update Remote Issue Link"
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
						"Issue Remote Links"
					],
					"operation": [
						"Create Or Update Remote Issue Link"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/issue/{issueIdOrKey}/remotelink/{linkId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Delete Remote Issue Link By ID"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "10000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Delete Remote Issue Link By ID"
					]
				}
			}
		},
		{
			"displayName": "Link ID",
			"name": "linkId",
			"required": true,
			"description": "The ID of a remote issue link.",
			"default": "10000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Delete Remote Issue Link By ID"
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
						"Issue Remote Links"
					],
					"operation": [
						"Delete Remote Issue Link By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issue/{issueIdOrKey}/remotelink/{linkId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Get Remote Issue Link By ID"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Get Remote Issue Link By ID"
					]
				}
			}
		},
		{
			"displayName": "Link ID",
			"name": "linkId",
			"required": true,
			"description": "The ID of the remote issue link.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Get Remote Issue Link By ID"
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
						"Issue Remote Links"
					],
					"operation": [
						"Get Remote Issue Link By ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issue/{issueIdOrKey}/remotelink/{linkId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Update Remote Issue Link"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key of the issue.",
			"default": "10000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Update Remote Issue Link"
					]
				}
			}
		},
		{
			"displayName": "Link ID",
			"name": "linkId",
			"required": true,
			"description": "The ID of the remote issue link.",
			"default": "10000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Update Remote Issue Link"
					]
				}
			}
		},
		{
			"displayName": "Application",
			"name": "application",
			"type": "json",
			"default": "{}",
			"description": "The application the linked item is in.",
			"routing": {
				"send": {
					"property": "application",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Update Remote Issue Link"
					]
				}
			}
		},
		{
			"displayName": "Global ID",
			"name": "globalId",
			"type": "string",
			"default": "",
			"description": "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
			"routing": {
				"send": {
					"property": "globalId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Update Remote Issue Link"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Object",
			"name": "object",
			"type": "json",
			"default": "{\n  \"icon\": {},\n  \"status\": {\n    \"icon\": {}\n  }\n}",
			"description": "The linked item.",
			"routing": {
				"send": {
					"property": "object",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Update Remote Issue Link"
					]
				}
			}
		},
		{
			"displayName": "Relationship",
			"name": "relationship",
			"type": "string",
			"default": "",
			"description": "Description of the relationship between the issue and the linked item. If not set, the relationship description \"links to\" is used in Jira.",
			"routing": {
				"send": {
					"property": "relationship",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Remote Links"
					],
					"operation": [
						"Update Remote Issue Link"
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
						"Issue Remote Links"
					],
					"operation": [
						"Update Remote Issue Link"
					]
				}
			}
		},
];
