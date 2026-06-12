import type { INodeProperties } from 'n8n-workflow';

export const issueLinkTypesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					]
				}
			},
			"options": [
				{
					"name": "Get Issue Link Types",
					"value": "Get Issue Link Types",
					"action": "Get issue link types",
					"description": "Returns a list of all issue link types.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project in the site.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issueLinkType"
						}
					}
				},
				{
					"name": "Create Issue Link Type",
					"value": "Create Issue Link Type",
					"action": "Create issue link type",
					"description": "Creates an issue link type. Use this operation to create descriptions of the reasons why issues are linked. The issue link type consists of a name and descriptions for a link's inward and outward relationships.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issueLinkType"
						}
					}
				},
				{
					"name": "Delete Issue Link Type",
					"value": "Delete Issue Link Type",
					"action": "Delete issue link type",
					"description": "Deletes an issue link type.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issueLinkType/{{$parameter[\"issueLinkTypeId\"]}}"
						}
					}
				},
				{
					"name": "Get Issue Link Type",
					"value": "Get Issue Link Type",
					"action": "Get issue link type",
					"description": "Returns an issue link type.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project in the site.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issueLinkType/{{$parameter[\"issueLinkTypeId\"]}}"
						}
					}
				},
				{
					"name": "Update Issue Link Type",
					"value": "Update Issue Link Type",
					"action": "Update issue link type",
					"description": "Updates an issue link type.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issueLinkType/{{$parameter[\"issueLinkTypeId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/issueLinkType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					],
					"operation": [
						"Get Issue Link Types"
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
						"Issue Link Types"
					],
					"operation": [
						"Get Issue Link Types"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issueLinkType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					],
					"operation": [
						"Create Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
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
						"Issue Link Types"
					],
					"operation": [
						"Create Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "Inward",
			"name": "inward",
			"type": "string",
			"default": "",
			"description": "The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
			"routing": {
				"send": {
					"property": "inward",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					],
					"operation": [
						"Create Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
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
						"Issue Link Types"
					],
					"operation": [
						"Create Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "Outward",
			"name": "outward",
			"type": "string",
			"default": "",
			"description": "The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
			"routing": {
				"send": {
					"property": "outward",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					],
					"operation": [
						"Create Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"description": "The URL of the issue link type. Read only.",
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
						"Issue Link Types"
					],
					"operation": [
						"Create Issue Link Type"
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
						"Issue Link Types"
					],
					"operation": [
						"Create Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/issueLinkType/{issueLinkTypeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					],
					"operation": [
						"Delete Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "Issue Link Type ID",
			"name": "issueLinkTypeId",
			"required": true,
			"description": "The ID of the issue link type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					],
					"operation": [
						"Delete Issue Link Type"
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
						"Issue Link Types"
					],
					"operation": [
						"Delete Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issueLinkType/{issueLinkTypeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					],
					"operation": [
						"Get Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "Issue Link Type ID",
			"name": "issueLinkTypeId",
			"required": true,
			"description": "The ID of the issue link type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					],
					"operation": [
						"Get Issue Link Type"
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
						"Issue Link Types"
					],
					"operation": [
						"Get Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issueLinkType/{issueLinkTypeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					],
					"operation": [
						"Update Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "Issue Link Type ID",
			"name": "issueLinkTypeId",
			"required": true,
			"description": "The ID of the issue link type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					],
					"operation": [
						"Update Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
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
						"Issue Link Types"
					],
					"operation": [
						"Update Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "Inward",
			"name": "inward",
			"type": "string",
			"default": "",
			"description": "The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
			"routing": {
				"send": {
					"property": "inward",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					],
					"operation": [
						"Update Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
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
						"Issue Link Types"
					],
					"operation": [
						"Update Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "Outward",
			"name": "outward",
			"type": "string",
			"default": "",
			"description": "The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
			"routing": {
				"send": {
					"property": "outward",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Link Types"
					],
					"operation": [
						"Update Issue Link Type"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"description": "The URL of the issue link type. Read only.",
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
						"Issue Link Types"
					],
					"operation": [
						"Update Issue Link Type"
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
						"Issue Link Types"
					],
					"operation": [
						"Update Issue Link Type"
					]
				}
			}
		},
];
