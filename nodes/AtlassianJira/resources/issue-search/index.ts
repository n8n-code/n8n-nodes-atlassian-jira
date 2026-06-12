import type { INodeProperties } from 'n8n-workflow';

export const issueSearchDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					]
				}
			},
			"options": [
				{
					"name": "Get Issue Picker Resource",
					"value": "Get Issue Picker Resource",
					"action": "Get issue picker suggestions",
					"description": "Returns lists of issues matching a query string. Use this resource to provide auto-completion suggestions when the user is looking for an issue using a word or string.\n\nThis operation returns two lists:\n\n *  `History Search` which includes issues from the user's history of created, edited, or viewed issues that contain the string in the `query` parameter.\n *  `Current Search` which includes issues that match the JQL expression in `currentJQL` and contain the string in the `query` parameter.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/picker"
						}
					}
				},
				{
					"name": "Match Issues",
					"value": "Match Issues",
					"action": "Check issues against JQL",
					"description": "Checks whether one or more issues would be returned by one or more JQL queries.\n\n**[Permissions](#permissions) required:** None, however, issues are only matched against JQL queries where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/jql/match"
						}
					}
				},
				{
					"name": "Search For Issues Using Jql",
					"value": "Search For Issues Using Jql",
					"action": "Search for issues using JQL (GET)",
					"description": "Searches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ).\n\nIf the JQL query expression is too large to be encoded as a query parameter, use the [POST](#api-rest-api-3-search-post) version of this resource.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/search"
						}
					}
				},
				{
					"name": "Search For Issues Using Jql Post",
					"value": "Search For Issues Using Jql Post",
					"action": "Search for issues using JQL (POST)",
					"description": "Searches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ).\n\nThere is a [GET](#api-rest-api-3-search-get) version of this resource that can be used for smaller JQL query expressions.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/search"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/issue/picker",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Get Issue Picker Resource"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "A string to match against text fields in the issue such as title, description, or comments.",
			"default": "query",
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
						"Issue Search"
					],
					"operation": [
						"Get Issue Picker Resource"
					]
				}
			}
		},
		{
			"displayName": "Current JQL",
			"name": "currentJQL",
			"description": "A JQL query defining a list of issues to search for the query term. Note that `username` and `userkey` cannot be used as search terms for this parameter, due to privacy reasons. Use `accountId` instead.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "currentJQL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Get Issue Picker Resource"
					]
				}
			}
		},
		{
			"displayName": "Current Issue Key",
			"name": "currentIssueKey",
			"description": "The key of an issue to exclude from search results. For example, the issue the user is viewing when they perform this query.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "currentIssueKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Get Issue Picker Resource"
					]
				}
			}
		},
		{
			"displayName": "Current Project ID",
			"name": "currentProjectId",
			"description": "The ID of a project that suggested issues must belong to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "currentProjectId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Get Issue Picker Resource"
					]
				}
			}
		},
		{
			"displayName": "Show Sub Tasks",
			"name": "showSubTasks",
			"description": "Indicate whether to include subtasks in the suggestions list.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showSubTasks",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Get Issue Picker Resource"
					]
				}
			}
		},
		{
			"displayName": "Show Sub Task Parent",
			"name": "showSubTaskParent",
			"description": "When `currentIssueKey` is a subtask, whether to include the parent issue in the suggestions if it matches the query.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showSubTaskParent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Get Issue Picker Resource"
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
						"Issue Search"
					],
					"operation": [
						"Get Issue Picker Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/jql/match",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Match Issues"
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
			"description": "A list of issue IDs.",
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
						"Issue Search"
					],
					"operation": [
						"Match Issues"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Jqls",
			"name": "jqls",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of JQL queries.",
			"routing": {
				"send": {
					"property": "jqls",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Match Issues"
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
						"Issue Search"
					],
					"operation": [
						"Match Issues"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql"
					]
				}
			}
		},
		{
			"displayName": "Jql",
			"name": "jql",
			"description": "The [JQL](https://confluence.atlassian.com/x/egORLQ) that defines the search. Note:\n\n *  If no JQL expression is provided, all issues are returned.\n *  `username` and `userkey` cannot be used as search terms due to privacy reasons. Use `accountId` instead.\n *  If a user has hidden their email address in their user profile, partial matches of the email address will not find the user. An exact match is required.",
			"default": "project = HSP",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "jql",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql"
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
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page. To manage page size, Jira may return fewer items per page where a large number of fields are requested. The greatest number of items returned per page is achieved when requesting `id` or `key` only.",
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
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql"
					]
				}
			}
		},
		{
			"displayName": "Validate Query",
			"name": "validateQuery",
			"description": "Determines how to validate the JQL query and treat the validation results. Supported values are:\n\n *  `strict` Returns a 400 response code if any errors are found, along with a list of all errors (and warnings).\n *  `warn` Returns all errors as warnings.\n *  `none` No validation is performed.\n *  `true` *Deprecated* A legacy synonym for `strict`.\n *  `false` *Deprecated* A legacy synonym for `warn`.\n\nNote: If the JQL is not correctly formed a 400 response code is returned, regardless of the `validateQuery` value.",
			"default": "strict",
			"type": "options",
			"options": [
				{
					"name": "Strict",
					"value": "strict"
				},
				{
					"name": "Warn",
					"value": "warn"
				},
				{
					"name": "None",
					"value": "none"
				},
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "validateQuery",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nExamples:\n\n *  `summary,comment` Returns only the summary and comments fields.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nThis parameter may be specified multiple times. For example, `fields=field1,field2&fields=field3`.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.",
			"default": "[\n  \"*navigable\"\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about issues in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.",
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
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"description": "A list of issue property keys for issue properties to include in the results. This parameter accepts a comma-separated list. Multiple properties can also be provided using an ampersand separated list. For example, `properties=prop1,prop2&properties=prop3`. A maximum of 5 issue property keys can be specified.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "properties",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql"
					]
				}
			}
		},
		{
			"displayName": "Fields By Keys",
			"name": "fieldsByKeys",
			"description": "Reference fields by their key (rather than ID).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "fieldsByKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql"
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
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql Post"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Use [expand](em>#expansion) to include additional information about issues in the response. Note that, unlike the majority of instances where `expand` is specified, `expand` is defined as a list of values. The expand options are:\n\n *  `renderedFields` Returns field values rendered in HTML format.\n *  `names` Returns the display name of each field.\n *  `schema` Returns the schema describing a field type.\n *  `transitions` Returns all possible transitions for the issue.\n *  `operations` Returns all possible operations for the issue.\n *  `editmeta` Returns information about how each field can be edited.\n *  `changelog` Returns a list of recent updates to an issue, sorted by date, starting from the most recent.\n *  `versionedRepresentations` Instead of `fields`, returns `versionedRepresentations` a JSON array containing each version of a field's value, with the highest numbered item representing the most recent version.",
			"routing": {
				"send": {
					"property": "expand",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql Post"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of fields to return for each issue, use it to retrieve a subset of fields. This parameter accepts a comma-separated list. Expand options include:\n\n *  `*all` Returns all fields.\n *  `*navigable` Returns navigable fields.\n *  Any issue field, prefixed with a minus to exclude.\n\nThe default is `*navigable`.\n\nExamples:\n\n *  `summary,comment` Returns the summary and comments fields only.\n *  `-description` Returns all navigable (default) fields except description.\n *  `*all,-comment` Returns all fields except comments.\n\nMultiple `fields` parameters can be included in a request.\n\nNote: All navigable fields are returned by default. This differs from [GET issue](#api-rest-api-3-issue-issueIdOrKey-get) where the default is all fields.",
			"routing": {
				"send": {
					"property": "fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql Post"
					]
				}
			}
		},
		{
			"displayName": "Fields By Keys",
			"name": "fieldsByKeys",
			"type": "boolean",
			"default": true,
			"description": "Reference fields by their key (rather than ID). The default is `false`.",
			"routing": {
				"send": {
					"property": "fieldsByKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql Post"
					]
				}
			}
		},
		{
			"displayName": "Jql",
			"name": "jql",
			"type": "string",
			"default": "",
			"description": "A [JQL](https://confluence.atlassian.com/x/egORLQ) expression.",
			"routing": {
				"send": {
					"property": "jql",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql Post"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 50,
			"description": "The maximum number of items to return per page.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql Post"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of up to 5 issue properties to include in the results. This parameter accepts a comma-separated list.",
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
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql Post"
					]
				}
			}
		},
		{
			"displayName": "Start At",
			"name": "startAt",
			"type": "number",
			"default": 0,
			"description": "The index of the first item to return in the page of results (page offset). The base index is `0`.",
			"routing": {
				"send": {
					"property": "startAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql Post"
					]
				}
			}
		},
		{
			"displayName": "Validate Query",
			"name": "validateQuery",
			"type": "options",
			"default": "strict",
			"description": "Determines how to validate the JQL query and treat the validation results. Supported values:\n\n *  `strict` Returns a 400 response code if any errors are found, along with a list of all errors (and warnings).\n *  `warn` Returns all errors as warnings.\n *  `none` No validation is performed.\n *  `true` *Deprecated* A legacy synonym for `strict`.\n *  `false` *Deprecated* A legacy synonym for `warn`.\n\nThe default is `strict`.\n\nNote: If the JQL is not correctly formed a 400 response code is returned, regardless of the `validateQuery` value.",
			"options": [
				{
					"name": "Strict",
					"value": "strict"
				},
				{
					"name": "Warn",
					"value": "warn"
				},
				{
					"name": "None",
					"value": "none"
				},
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"send": {
					"property": "validateQuery",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql Post"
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
						"Issue Search"
					],
					"operation": [
						"Search For Issues Using Jql Post"
					]
				}
			}
		},
];
