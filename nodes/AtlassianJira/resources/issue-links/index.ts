import type { INodeProperties } from 'n8n-workflow';

export const issueLinksDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Links"
					]
				}
			},
			"options": [
				{
					"name": "Link Issues",
					"value": "Link Issues",
					"action": "Create issue link",
					"description": "Creates a link between two issues. Use this operation to indicate a relationship between two issues and optionally add a comment to the from (outward) issue. To use this resource the site must have [Issue Linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\nThis resource returns nothing on the creation of an issue link. To obtain the ID of the issue link, use `https://your-domain.atlassian.net/rest/api/3/issue/[linked issue key]?fields=issuelinks`.\n\nIf the link request duplicates a link, the response indicates that the issue link was created. If the request included a comment, the comment is added.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse project* [project permission](https://confluence.atlassian.com/x/yodKLg) for all the projects containing the issues to be linked,\n *  *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) on the project containing the from (outward) issue,\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issueLink"
						}
					}
				},
				{
					"name": "Delete Issue Link",
					"value": "Delete Issue Link",
					"action": "Delete issue link",
					"description": "Deletes an issue link.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  Browse project [project permission](https://confluence.atlassian.com/x/yodKLg) for all the projects containing the issues in the link.\n *  *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one of the projects containing issues in the link.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, permission to view both of the issues.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issueLink/{{$parameter[\"linkId\"]}}"
						}
					}
				},
				{
					"name": "Get Issue Link",
					"value": "Get Issue Link",
					"action": "Get issue link",
					"description": "Returns an issue link.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse project* [project permission](https://confluence.atlassian.com/x/yodKLg) for all the projects containing the linked issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, permission to view both of the issues.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issueLink/{{$parameter[\"linkId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /rest/api/3/issueLink",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Links"
					],
					"operation": [
						"Link Issues"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "comment",
			"type": "json",
			"default": "{\n  \"author\": {\n    \"avatarUrls\": {}\n  },\n  \"properties\": [\n    {}\n  ],\n  \"updateAuthor\": {},\n  \"visibility\": {}\n}",
			"description": "A comment.",
			"routing": {
				"send": {
					"property": "comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Links"
					],
					"operation": [
						"Link Issues"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Inward Issue",
			"name": "inwardIssue",
			"type": "json",
			"default": "{\n  \"fields\": {\n    \"assignee\": {\n      \"avatarUrls\": {}\n    },\n    \"issueType\": {\n      \"scope\": {\n        \"project\": {\n          \"avatarUrls\": {},\n          \"projectCategory\": {}\n        }\n      }\n    },\n    \"issuetype\": {},\n    \"priority\": {},\n    \"status\": {\n      \"statusCategory\": {}\n    },\n    \"timetracking\": {}\n  }\n}",
			"description": "The ID or key of a linked issue.",
			"routing": {
				"send": {
					"property": "inwardIssue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Links"
					],
					"operation": [
						"Link Issues"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Outward Issue",
			"name": "outwardIssue",
			"type": "json",
			"default": "{\n  \"fields\": {\n    \"assignee\": {\n      \"avatarUrls\": {}\n    },\n    \"issueType\": {\n      \"scope\": {\n        \"project\": {\n          \"avatarUrls\": {},\n          \"projectCategory\": {}\n        }\n      }\n    },\n    \"issuetype\": {},\n    \"priority\": {},\n    \"status\": {\n      \"statusCategory\": {}\n    },\n    \"timetracking\": {}\n  }\n}",
			"description": "The ID or key of a linked issue.",
			"routing": {
				"send": {
					"property": "outwardIssue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Links"
					],
					"operation": [
						"Link Issues"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "json",
			"default": "{}",
			"description": "This object is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it defines and reports on the type of link between the issues. Find a list of issue link types with [Get issue link types](#api-rest-api-3-issueLinkType-get).\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it defines and reports on issue link types.",
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Links"
					],
					"operation": [
						"Link Issues"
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
						"Issue Links"
					],
					"operation": [
						"Link Issues"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/issueLink/{linkId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Links"
					],
					"operation": [
						"Delete Issue Link"
					]
				}
			}
		},
		{
			"displayName": "Link ID",
			"name": "linkId",
			"required": true,
			"description": "The ID of the issue link.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Links"
					],
					"operation": [
						"Delete Issue Link"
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
						"Issue Links"
					],
					"operation": [
						"Delete Issue Link"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issueLink/{linkId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Links"
					],
					"operation": [
						"Get Issue Link"
					]
				}
			}
		},
		{
			"displayName": "Link ID",
			"name": "linkId",
			"required": true,
			"description": "The ID of the issue link.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Links"
					],
					"operation": [
						"Get Issue Link"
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
						"Issue Links"
					],
					"operation": [
						"Get Issue Link"
					]
				}
			}
		},
];
