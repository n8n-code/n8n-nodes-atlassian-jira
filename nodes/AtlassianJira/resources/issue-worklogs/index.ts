import type { INodeProperties } from 'n8n-workflow';

export const issueWorklogsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					]
				}
			},
			"options": [
				{
					"name": "Get Issue Worklog",
					"value": "Get Issue Worklog",
					"action": "Get issue worklogs",
					"description": "Returns worklogs for an issue, starting from the oldest worklog or from the worklog started on or after a date and time.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Workloads are only returned where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/worklog"
						}
					}
				},
				{
					"name": "Add Worklog",
					"value": "Add Worklog",
					"action": "Add worklog",
					"description": "Adds a worklog to an issue.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Work on issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/worklog"
						}
					}
				},
				{
					"name": "Delete Worklog",
					"value": "Delete Worklog",
					"action": "Delete worklog",
					"description": "Deletes a worklog from an issue.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Delete all worklogs*[ project permission](https://confluence.atlassian.com/x/yodKLg) to delete any worklog or *Delete own worklogs* to delete worklogs created by the user,\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/worklog/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Worklog",
					"value": "Get Worklog",
					"action": "Get worklog",
					"description": "Returns a worklog.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/worklog/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Worklog",
					"value": "Update Worklog",
					"action": "Update worklog",
					"description": "Updates a worklog.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Edit all worklogs*[ project permission](https://confluence.atlassian.com/x/yodKLg) to update any worklog or *Edit own worklogs* to update worklogs created by the user.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/worklog/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Ids Of Worklogs Deleted Since",
					"value": "Get Ids Of Worklogs Deleted Since",
					"action": "Get IDs of deleted worklogs",
					"description": "Returns a list of IDs and delete timestamps for worklogs deleted after a date and time.\n\nThis resource is paginated, with a limit of 1000 worklogs per page. Each page lists worklogs from oldest to youngest. If the number of items in the date range exceeds 1000, `until` indicates the timestamp of the youngest item on the page. Also, `nextPage` provides the URL for the next page of worklogs. The `lastPage` parameter is set to true on the last page of worklogs.\n\nThis resource does not return worklogs deleted during the minute preceding the request.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/worklog/deleted"
						}
					}
				},
				{
					"name": "Get Worklogs For Ids",
					"value": "Get Worklogs For Ids",
					"action": "Get worklogs",
					"description": "Returns worklog details for a list of worklog IDs.\n\nThe returned list of worklogs is limited to 1000 items.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, worklogs are only returned where either of the following is true:\n\n *  the worklog is set as *Viewable by All Users*.\n *  the user is a member of a project role or group with permission to view the worklog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/worklog/list"
						}
					}
				},
				{
					"name": "Get Ids Of Worklogs Modified Since",
					"value": "Get Ids Of Worklogs Modified Since",
					"action": "Get IDs of updated worklogs",
					"description": "Returns a list of IDs and update timestamps for worklogs updated after a date and time.\n\nThis resource is paginated, with a limit of 1000 worklogs per page. Each page lists worklogs from oldest to youngest. If the number of items in the date range exceeds 1000, `until` indicates the timestamp of the youngest item on the page. Also, `nextPage` provides the URL for the next page of worklogs. The `lastPage` parameter is set to true on the last page of worklogs.\n\nThis resource does not return worklogs updated during the minute preceding the request.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, worklogs are only returned where either of the following is true:\n\n *  the worklog is set as *Viewable by All Users*.\n *  the user is a member of a project role or group with permission to view the worklog.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/worklog/updated"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/issue/{issueIdOrKey}/worklog",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Get Issue Worklog"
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Issue Worklog"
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Issue Worklog"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 5000,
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Issue Worklog"
					]
				}
			}
		},
		{
			"displayName": "Started After",
			"name": "startedAfter",
			"description": "The worklog start date and time, as a UNIX timestamp in milliseconds, after which worklogs are returned.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "startedAfter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Get Issue Worklog"
					]
				}
			}
		},
		{
			"displayName": "Started Before",
			"name": "startedBefore",
			"description": "The worklog start date and time, as a UNIX timestamp in milliseconds, before which worklogs are returned.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "startedBefore",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Get Issue Worklog"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about worklogs in the response. This parameter accepts`properties`, which returns worklog properties.",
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Issue Worklog"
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Issue Worklog"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/issue/{issueIdOrKey}/worklog",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key the issue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Notify Users",
			"name": "notifyUsers",
			"description": "Whether users watching the issue are notified by email.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "notifyUsers",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Adjust Estimate",
			"name": "adjustEstimate",
			"description": "Defines how to update the issue's time estimate, the options are:\n\n *  `new` Sets the estimate to a specific value, defined in `newEstimate`.\n *  `leave` Leaves the estimate unchanged.\n *  `manual` Reduces the estimate by amount specified in `reduceBy`.\n *  `auto` Reduces the estimate by the value of `timeSpent` in the worklog.",
			"default": "auto",
			"type": "options",
			"options": [
				{
					"name": "New",
					"value": "new"
				},
				{
					"name": "Leave",
					"value": "leave"
				},
				{
					"name": "Manual",
					"value": "manual"
				},
				{
					"name": "Auto",
					"value": "auto"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "adjustEstimate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "New Estimate",
			"name": "newEstimate",
			"description": "The value to set as the issue's remaining time estimate, as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). For example, *2d*. Required when `adjustEstimate` is `new`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "newEstimate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Reduce By",
			"name": "reduceBy",
			"description": "The amount to reduce the issue's remaining estimate by, as days (\\#d), hours (\\#h), or minutes (\\#m). For example, *2d*. Required when `adjustEstimate` is `manual`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "reduceBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about work logs in the response. This parameter accepts `properties`, which returns worklog properties.",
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
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Override Editable Flag",
			"name": "overrideEditableFlag",
			"description": "Whether the worklog entry should be added to the issue even if the issue is not editable, because jira.issue.editable set to false or missing. For example, the issue is closed. Connect and Forge app users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) can use this flag.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideEditableFlag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Author",
			"name": "author",
			"type": "json",
			"default": "{\n  \"avatarUrls\": {}\n}",
			"description": "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "author",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "comment",
			"type": "string",
			"default": "",
			"description": "A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.",
			"routing": {
				"send": {
					"property": "comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"description": "The datetime on which the worklog was created.",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the worklog record.",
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
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Issue ID",
			"name": "issueId",
			"type": "string",
			"default": "",
			"description": "The ID of the issue this worklog is for.",
			"routing": {
				"send": {
					"property": "issueId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Details of properties for the worklog. Optional when creating or updating a worklog.",
			"routing": {
				"send": {
					"property": "properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"description": "The URL of the worklog item.",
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
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Started",
			"name": "started",
			"type": "string",
			"default": "",
			"description": "The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.",
			"routing": {
				"send": {
					"property": "started",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Time Spent",
			"name": "timeSpent",
			"type": "string",
			"default": "",
			"description": "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
			"routing": {
				"send": {
					"property": "timeSpent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Time Spent Seconds",
			"name": "timeSpentSeconds",
			"type": "number",
			"default": 0,
			"description": "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
			"routing": {
				"send": {
					"property": "timeSpentSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Update Author",
			"name": "updateAuthor",
			"type": "json",
			"default": "{\n  \"avatarUrls\": {}\n}",
			"description": "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "updateAuthor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Updated",
			"name": "updated",
			"type": "string",
			"default": "",
			"description": "The datetime on which the worklog was last updated.",
			"routing": {
				"send": {
					"property": "updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "Visibility",
			"name": "visibility",
			"type": "json",
			"default": "{}",
			"description": "The group or role to which this item is visible.",
			"routing": {
				"send": {
					"property": "visibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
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
						"Issue Worklogs"
					],
					"operation": [
						"Add Worklog"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/issue/{issueIdOrKey}/worklog/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Delete Worklog"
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
						"Issue Worklogs"
					],
					"operation": [
						"Delete Worklog"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the worklog.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Delete Worklog"
					]
				}
			}
		},
		{
			"displayName": "Notify Users",
			"name": "notifyUsers",
			"description": "Whether users watching the issue are notified by email.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "notifyUsers",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Delete Worklog"
					]
				}
			}
		},
		{
			"displayName": "Adjust Estimate",
			"name": "adjustEstimate",
			"description": "Defines how to update the issue's time estimate, the options are:\n\n *  `new` Sets the estimate to a specific value, defined in `newEstimate`.\n *  `leave` Leaves the estimate unchanged.\n *  `manual` Increases the estimate by amount specified in `increaseBy`.\n *  `auto` Reduces the estimate by the value of `timeSpent` in the worklog.",
			"default": "auto",
			"type": "options",
			"options": [
				{
					"name": "New",
					"value": "new"
				},
				{
					"name": "Leave",
					"value": "leave"
				},
				{
					"name": "Manual",
					"value": "manual"
				},
				{
					"name": "Auto",
					"value": "auto"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "adjustEstimate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Delete Worklog"
					]
				}
			}
		},
		{
			"displayName": "New Estimate",
			"name": "newEstimate",
			"description": "The value to set as the issue's remaining time estimate, as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). For example, *2d*. Required when `adjustEstimate` is `new`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "newEstimate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Delete Worklog"
					]
				}
			}
		},
		{
			"displayName": "Increase By",
			"name": "increaseBy",
			"description": "The amount to increase the issue's remaining estimate by, as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). For example, *2d*. Required when `adjustEstimate` is `manual`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "increaseBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Delete Worklog"
					]
				}
			}
		},
		{
			"displayName": "Override Editable Flag",
			"name": "overrideEditableFlag",
			"description": "Whether the work log entry should be added to the issue even if the issue is not editable, because jira.issue.editable set to false or missing. For example, the issue is closed. Connect and Forge app users with admin permission can use this flag.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideEditableFlag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Delete Worklog"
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
						"Issue Worklogs"
					],
					"operation": [
						"Delete Worklog"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issue/{issueIdOrKey}/worklog/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Get Worklog"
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Worklog"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the worklog.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Get Worklog"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about work logs in the response. This parameter accepts\n\n`properties`, which returns worklog properties.",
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Worklog"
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Worklog"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issue/{issueIdOrKey}/worklog/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Issue ID Or Key",
			"name": "issueIdOrKey",
			"required": true,
			"description": "The ID or key the issue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the worklog.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Notify Users",
			"name": "notifyUsers",
			"description": "Whether users watching the issue are notified by email.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "notifyUsers",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Adjust Estimate",
			"name": "adjustEstimate",
			"description": "Defines how to update the issue's time estimate, the options are:\n\n *  `new` Sets the estimate to a specific value, defined in `newEstimate`.\n *  `leave` Leaves the estimate unchanged.\n *  `auto` Updates the estimate by the difference between the original and updated value of `timeSpent` or `timeSpentSeconds`.",
			"default": "auto",
			"type": "options",
			"options": [
				{
					"name": "New",
					"value": "new"
				},
				{
					"name": "Leave",
					"value": "leave"
				},
				{
					"name": "Manual",
					"value": "manual"
				},
				{
					"name": "Auto",
					"value": "auto"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "adjustEstimate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "New Estimate",
			"name": "newEstimate",
			"description": "The value to set as the issue's remaining time estimate, as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). For example, *2d*. Required when `adjustEstimate` is `new`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "newEstimate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about worklogs in the response. This parameter accepts `properties`, which returns worklog properties.",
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
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Override Editable Flag",
			"name": "overrideEditableFlag",
			"description": "Whether the worklog should be added to the issue even if the issue is not editable. For example, because the issue is closed. Connect and Forge app users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) can use this flag.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideEditableFlag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Author",
			"name": "author",
			"type": "json",
			"default": "{\n  \"avatarUrls\": {}\n}",
			"description": "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "author",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "comment",
			"type": "string",
			"default": "",
			"description": "A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.",
			"routing": {
				"send": {
					"property": "comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"description": "The datetime on which the worklog was created.",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the worklog record.",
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
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Issue ID",
			"name": "issueId",
			"type": "string",
			"default": "",
			"description": "The ID of the issue this worklog is for.",
			"routing": {
				"send": {
					"property": "issueId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Details of properties for the worklog. Optional when creating or updating a worklog.",
			"routing": {
				"send": {
					"property": "properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"description": "The URL of the worklog item.",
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
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Started",
			"name": "started",
			"type": "string",
			"default": "",
			"description": "The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.",
			"routing": {
				"send": {
					"property": "started",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Time Spent",
			"name": "timeSpent",
			"type": "string",
			"default": "",
			"description": "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
			"routing": {
				"send": {
					"property": "timeSpent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Time Spent Seconds",
			"name": "timeSpentSeconds",
			"type": "number",
			"default": 0,
			"description": "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
			"routing": {
				"send": {
					"property": "timeSpentSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Update Author",
			"name": "updateAuthor",
			"type": "json",
			"default": "{\n  \"avatarUrls\": {}\n}",
			"description": "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "updateAuthor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Updated",
			"name": "updated",
			"type": "string",
			"default": "",
			"description": "The datetime on which the worklog was last updated.",
			"routing": {
				"send": {
					"property": "updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "Visibility",
			"name": "visibility",
			"type": "json",
			"default": "{}",
			"description": "The group or role to which this item is visible.",
			"routing": {
				"send": {
					"property": "visibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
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
						"Issue Worklogs"
					],
					"operation": [
						"Update Worklog"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/worklog/deleted",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Get Ids Of Worklogs Deleted Since"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "The date and time, as a UNIX timestamp in milliseconds, after which deleted worklogs are returned.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Get Ids Of Worklogs Deleted Since"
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Ids Of Worklogs Deleted Since"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/worklog/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Get Worklogs For Ids"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about worklogs in the response. This parameter accepts `properties` that returns the properties of each worklog.",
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Worklogs For Ids"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of worklog IDs.",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Get Worklogs For Ids"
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Worklogs For Ids"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/worklog/updated",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Get Ids Of Worklogs Modified Since"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "The date and time, as a UNIX timestamp in milliseconds, after which updated worklogs are returned.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklogs"
					],
					"operation": [
						"Get Ids Of Worklogs Modified Since"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about worklogs in the response. This parameter accepts `properties` that returns the properties of each worklog.",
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Ids Of Worklogs Modified Since"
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
						"Issue Worklogs"
					],
					"operation": [
						"Get Ids Of Worklogs Modified Since"
					]
				}
			}
		},
];
