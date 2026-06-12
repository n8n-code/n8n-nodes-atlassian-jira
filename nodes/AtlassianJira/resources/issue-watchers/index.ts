import type { INodeProperties } from 'n8n-workflow';

export const issueWatchersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Watchers"
					]
				}
			},
			"options": [
				{
					"name": "Get Is Watching Issue Bulk",
					"value": "Get Is Watching Issue Bulk",
					"action": "Get is watching issue bulk",
					"description": "Returns, for the user, details of the watched status of issues from a list. If an issue ID is invalid, the returned watched status is `false`.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issue/watching"
						}
					}
				},
				{
					"name": "Remove Watcher",
					"value": "Remove Watcher",
					"action": "Delete watcher",
					"description": "Deletes a user as a watcher of an issue.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  To remove users other than themselves from the watchlist, *Manage watcher list* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/watchers"
						}
					}
				},
				{
					"name": "Get Issue Watchers",
					"value": "Get Issue Watchers",
					"action": "Get issue watchers",
					"description": "Returns the watchers for an issue.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is ini\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  To see details of users on the watchlist other than themselves, *View voters and watchers* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/watchers"
						}
					}
				},
				{
					"name": "Add Watcher",
					"value": "Add Watcher",
					"action": "Add watcher",
					"description": "Adds a user as a watcher of an issue by passing the account ID of the user. For example, `\"5b10ac8d82e05b22cc7d4ef5\"`. If no user is specified the calling user is added.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  To add users other than themselves to the watchlist, *Manage watcher list* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/watchers"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /rest/api/3/issue/watching",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Watchers"
					],
					"operation": [
						"Get Is Watching Issue Bulk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Issue Ids",
			"name": "issueIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of issue IDs.",
			"routing": {
				"send": {
					"property": "issueIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Watchers"
					],
					"operation": [
						"Get Is Watching Issue Bulk"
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
						"Issue Watchers"
					],
					"operation": [
						"Get Is Watching Issue Bulk"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/issue/{issueIdOrKey}/watchers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Watchers"
					],
					"operation": [
						"Remove Watcher"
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
						"Issue Watchers"
					],
					"operation": [
						"Remove Watcher"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"description": "This parameter is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "username",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Watchers"
					],
					"operation": [
						"Remove Watcher"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"description": "The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required.",
			"default": "5b10ac8d82e05b22cc7d4ef5",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "accountId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Watchers"
					],
					"operation": [
						"Remove Watcher"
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
						"Issue Watchers"
					],
					"operation": [
						"Remove Watcher"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issue/{issueIdOrKey}/watchers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Watchers"
					],
					"operation": [
						"Get Issue Watchers"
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
						"Issue Watchers"
					],
					"operation": [
						"Get Issue Watchers"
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
						"Issue Watchers"
					],
					"operation": [
						"Get Issue Watchers"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issue/{issueIdOrKey}/watchers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Watchers"
					],
					"operation": [
						"Add Watcher"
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
						"Issue Watchers"
					],
					"operation": [
						"Add Watcher"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issue/{issueIdOrKey}/watchers<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Watchers"
					],
					"operation": [
						"Add Watcher"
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
						"Issue Watchers"
					],
					"operation": [
						"Add Watcher"
					]
				}
			}
		},
];
