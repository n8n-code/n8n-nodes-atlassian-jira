import type { INodeProperties } from 'n8n-workflow';

export const filtersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					]
				}
			},
			"options": [
				{
					"name": "Create Filter",
					"value": "Create Filter",
					"action": "Create filter",
					"description": "Creates a filter. The filter is shared according to the [default share scope](#api-rest-api-3-filter-post). The filter is not selected as a favorite.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/filter"
						}
					}
				},
				{
					"name": "Get Favourite Filters",
					"value": "Get Favourite Filters",
					"action": "Get favorite filters",
					"description": "Returns the visible favorite filters of the user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** A favorite filter is only visible to the user where the filter is:\n\n *  owned by the user.\n *  shared with a group that the user is a member of.\n *  shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  shared with a public project.\n *  shared with the public.\n\nFor example, if the user favorites a public filter that is subsequently made private that filter is not returned by this operation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/filter/favourite"
						}
					}
				},
				{
					"name": "Get My Filters",
					"value": "Get My Filters",
					"action": "Get my filters",
					"description": "Returns the filters owned by the user. If `includeFavourites` is `true`, the user's visible favorite filters are also returned.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, a favorite filters is only visible to the user where the filter is:\n\n *  owned by the user.\n *  shared with a group that the user is a member of.\n *  shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  shared with a public project.\n *  shared with the public.\n\nFor example, if the user favorites a public filter that is subsequently made private that filter is not returned by this operation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/filter/my"
						}
					}
				},
				{
					"name": "Get Filters Paginated",
					"value": "Get Filters Paginated",
					"action": "Search for filters",
					"description": "Returns a [paginated](#pagination) list of filters. Use this operation to get:\n\n *  specific filters, by defining `id` only.\n *  filters that match all of the specified attributes. For example, all filters for a user with a particular word in their name. When multiple attributes are specified only filters matching all attributes are returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, only the following filters that match the query parameters are returned:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/filter/search"
						}
					}
				},
				{
					"name": "Delete Filter",
					"value": "Delete Filter",
					"action": "Delete filter",
					"description": "Delete a filter.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however filters can only be deleted by the creator of the filter or a user with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Filter",
					"value": "Get Filter",
					"action": "Get filter",
					"description": "Returns a filter.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, the filter is only returned where it is:\n\n *  owned by the user.\n *  shared with a group that the user is a member of.\n *  shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  shared with a public project.\n *  shared with the public.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Filter",
					"value": "Update Filter",
					"action": "Update filter",
					"description": "Updates a filter. Use this operation to update a filter's name, description, JQL, or sharing.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however the user must own the filter.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Reset Columns",
					"value": "Reset Columns",
					"action": "Reset columns",
					"description": "Reset the user's column configuration for the filter to the default.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, columns are only reset for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}/columns"
						}
					}
				},
				{
					"name": "Get Columns",
					"value": "Get Columns",
					"action": "Get columns",
					"description": "Returns the columns configured for a filter. The column configuration is used when the filter's results are viewed in *List View* with the *Columns* set to *Filter*.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, column details are only returned for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}/columns"
						}
					}
				},
				{
					"name": "Set Columns",
					"value": "Set Columns",
					"action": "Set columns",
					"description": "Sets the columns for a filter. Only navigable fields can be set as columns. Use [Get fields](#api-rest-api-3-field-get) to get the list fields in Jira. A navigable field has `navigable` set to `true`.\n\nThe parameters for this resource are expressed as HTML form data. For example, in curl:\n\n`curl -X PUT -d columns=summary -d columns=description https://your-domain.atlassian.net/rest/api/3/filter/10000/columns`\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, columns are only set for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}/columns"
						}
					}
				},
				{
					"name": "Delete Favourite For Filter",
					"value": "Delete Favourite For Filter",
					"action": "Remove filter as favorite",
					"description": "Removes a filter as a favorite for the user. Note that this operation only removes filters visible to the user from the user's favorites list. For example, if the user favorites a public filter that is subsequently made private (and is therefore no longer visible on their favorites list) they cannot remove it from their favorites list.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}/favourite"
						}
					}
				},
				{
					"name": "Set Favourite For Filter",
					"value": "Set Favourite For Filter",
					"action": "Add filter as favorite",
					"description": "Add a filter as a favorite for the user.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, the user can only favorite:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}/favourite"
						}
					}
				},
				{
					"name": "Change Filter Owner",
					"value": "Change Filter Owner",
					"action": "Change filter owner",
					"description": "Changes the owner of the filter.\n\n**[Permissions](#permissions) required:** Permission to access Jira. However, the user must own the filter or have the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/filter/{{$parameter[\"id\"]}}/owner"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /rest/api/3/filter",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `sharedUsers` Returns the users that the filter is shared with. This includes users that can browse projects that the filter is shared with. If you don't specify `sharedUsers`, then the `sharedUsers` object is returned but it doesn't list any users. The list of users returned is limited to 1000, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 1000 users, use `?expand=sharedUsers[1001:2000]`.\n *  `subscriptions` Returns the users that are subscribed to the filter. If you don't specify `subscriptions`, the `subscriptions` object is returned but it doesn't list any subscriptions. The list of subscriptions returned is limited to 1000, to access additional subscriptions append `[start-index:end-index]` to the expand request. For example, to access the next 1000 subscriptions, use `?expand=subscriptions[1001:2000]`.",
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
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Override Share Permissions",
			"name": "overrideSharePermissions",
			"description": "EXPERIMENTAL: Whether share permissions are overridden to enable filters with any share permissions to be created. Available to users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideSharePermissions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description of the filter.",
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
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Edit Permissions",
			"name": "editPermissions",
			"type": "json",
			"default": "[\n  {\n    \"group\": {},\n    \"project\": {\n      \"archivedBy\": {\n        \"applicationRoles\": {\n          \"items\": [\n            {\n              \"defaultGroups\": [\n                null\n              ],\n              \"defaultGroupsDetails\": [\n                {}\n              ],\n              \"groupDetails\": [\n                {}\n              ],\n              \"groups\": [\n                null\n              ]\n            }\n          ],\n          \"pagingCallback\": {}\n        },\n        \"avatarUrls\": {},\n        \"groups\": {\n          \"items\": [\n            {}\n          ],\n          \"pagingCallback\": {}\n        }\n      },\n      \"avatarUrls\": {},\n      \"components\": [\n        {\n          \"assignee\": {},\n          \"lead\": {},\n          \"realAssignee\": {}\n        }\n      ],\n      \"deletedBy\": {},\n      \"insight\": {},\n      \"issueTypeHierarchy\": {\n        \"levels\": [\n          {\n            \"issueTypeIds\": [\n              null\n            ]\n          }\n        ]\n      },\n      \"issueTypes\": [\n        {\n          \"scope\": {\n            \"project\": {\n              \"avatarUrls\": {},\n              \"projectCategory\": {}\n            }\n          }\n        }\n      ],\n      \"landingPageInfo\": {},\n      \"lead\": {},\n      \"permissions\": {},\n      \"projectCategory\": {},\n      \"versions\": [\n        {\n          \"issuesStatusForFixVersion\": {},\n          \"operations\": [\n            {}\n          ]\n        }\n      ]\n    },\n    \"role\": {\n      \"actors\": [\n        {\n          \"actorGroup\": {},\n          \"actorUser\": {}\n        }\n      ],\n      \"scope\": {}\n    },\n    \"user\": {\n      \"avatarUrls\": {}\n    }\n  }\n]",
			"description": "The groups and projects that can edit the filter.",
			"routing": {
				"send": {
					"property": "editPermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Favourite",
			"name": "favourite",
			"type": "boolean",
			"default": true,
			"description": "Whether the filter is selected as a favorite.",
			"routing": {
				"send": {
					"property": "favourite",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Favourited Count",
			"name": "favouritedCount",
			"type": "number",
			"default": 0,
			"description": "The count of how many users have selected this filter as a favorite, including the filter owner.",
			"routing": {
				"send": {
					"property": "favouritedCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The unique identifier for the filter.",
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
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Jql",
			"name": "jql",
			"type": "string",
			"default": "",
			"description": "The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.",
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
						"Filters"
					],
					"operation": [
						"Create Filter"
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
			"description": "The name of the filter. Must be unique.",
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
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"type": "json",
			"default": "{\n  \"applicationRoles\": {\n    \"items\": [\n      {\n        \"defaultGroups\": [\n          null\n        ],\n        \"defaultGroupsDetails\": [\n          {}\n        ],\n        \"groupDetails\": [\n          {}\n        ],\n        \"groups\": [\n          null\n        ]\n      }\n    ],\n    \"pagingCallback\": {}\n  },\n  \"avatarUrls\": {},\n  \"groups\": {\n    \"items\": [\n      {}\n    ],\n    \"pagingCallback\": {}\n  }\n}",
			"description": "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "owner",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Search URL",
			"name": "searchUrl",
			"type": "string",
			"default": "",
			"description": "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
			"routing": {
				"send": {
					"property": "searchUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"description": "The URL of the filter.",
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
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Share Permissions",
			"name": "sharePermissions",
			"type": "json",
			"default": "[\n  {\n    \"group\": {},\n    \"project\": {\n      \"archivedBy\": {\n        \"applicationRoles\": {\n          \"items\": [\n            {\n              \"defaultGroups\": [\n                null\n              ],\n              \"defaultGroupsDetails\": [\n                {}\n              ],\n              \"groupDetails\": [\n                {}\n              ],\n              \"groups\": [\n                null\n              ]\n            }\n          ],\n          \"pagingCallback\": {}\n        },\n        \"avatarUrls\": {},\n        \"groups\": {\n          \"items\": [\n            {}\n          ],\n          \"pagingCallback\": {}\n        }\n      },\n      \"avatarUrls\": {},\n      \"components\": [\n        {\n          \"assignee\": {},\n          \"lead\": {},\n          \"realAssignee\": {}\n        }\n      ],\n      \"deletedBy\": {},\n      \"insight\": {},\n      \"issueTypeHierarchy\": {\n        \"levels\": [\n          {\n            \"issueTypeIds\": [\n              null\n            ]\n          }\n        ]\n      },\n      \"issueTypes\": [\n        {\n          \"scope\": {\n            \"project\": {\n              \"avatarUrls\": {},\n              \"projectCategory\": {}\n            }\n          }\n        }\n      ],\n      \"landingPageInfo\": {},\n      \"lead\": {},\n      \"permissions\": {},\n      \"projectCategory\": {},\n      \"versions\": [\n        {\n          \"issuesStatusForFixVersion\": {},\n          \"operations\": [\n            {}\n          ]\n        }\n      ]\n    },\n    \"role\": {\n      \"actors\": [\n        {\n          \"actorGroup\": {},\n          \"actorUser\": {}\n        }\n      ],\n      \"scope\": {}\n    },\n    \"user\": {\n      \"avatarUrls\": {}\n    }\n  }\n]",
			"description": "The groups and projects that the filter is shared with.",
			"routing": {
				"send": {
					"property": "sharePermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Shared Users",
			"name": "sharedUsers",
			"type": "json",
			"default": "{\n  \"items\": [\n    {\n      \"applicationRoles\": {\n        \"items\": [\n          {\n            \"defaultGroups\": [\n              null\n            ],\n            \"defaultGroupsDetails\": [\n              {}\n            ],\n            \"groupDetails\": [\n              {}\n            ],\n            \"groups\": [\n              null\n            ]\n          }\n        ],\n        \"pagingCallback\": {}\n      },\n      \"avatarUrls\": {},\n      \"groups\": {\n        \"items\": [\n          {}\n        ],\n        \"pagingCallback\": {}\n      }\n    }\n  ]\n}",
			"description": "A paginated list of users sharing the filter. This includes users that are members of the groups or can browse the projects that the filter is shared with.",
			"routing": {
				"send": {
					"property": "sharedUsers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "Subscriptions",
			"name": "subscriptions",
			"type": "json",
			"default": "{\n  \"items\": [\n    {\n      \"group\": {},\n      \"user\": {\n        \"applicationRoles\": {\n          \"items\": [\n            {\n              \"defaultGroups\": [\n                null\n              ],\n              \"defaultGroupsDetails\": [\n                {}\n              ],\n              \"groupDetails\": [\n                {}\n              ],\n              \"groups\": [\n                null\n              ]\n            }\n          ],\n          \"pagingCallback\": {}\n        },\n        \"avatarUrls\": {},\n        \"groups\": {\n          \"items\": [\n            {}\n          ],\n          \"pagingCallback\": {}\n        }\n      }\n    }\n  ]\n}",
			"description": "A paginated list of subscriptions to a filter.",
			"routing": {
				"send": {
					"property": "subscriptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "View URL",
			"name": "viewUrl",
			"type": "string",
			"default": "",
			"description": "A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.",
			"routing": {
				"send": {
					"property": "viewUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Create Filter"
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
						"Filters"
					],
					"operation": [
						"Create Filter"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/filter/favourite",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get Favourite Filters"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `sharedUsers` Returns the users that the filter is shared with. This includes users that can browse projects that the filter is shared with. If you don't specify `sharedUsers`, then the `sharedUsers` object is returned but it doesn't list any users. The list of users returned is limited to 1000, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 1000 users, use `?expand=sharedUsers[1001:2000]`.\n *  `subscriptions` Returns the users that are subscribed to the filter. If you don't specify `subscriptions`, the `subscriptions` object is returned but it doesn't list any subscriptions. The list of subscriptions returned is limited to 1000, to access additional subscriptions append `[start-index:end-index]` to the expand request. For example, to access the next 1000 subscriptions, use `?expand=subscriptions[1001:2000]`.",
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
						"Filters"
					],
					"operation": [
						"Get Favourite Filters"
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
						"Filters"
					],
					"operation": [
						"Get Favourite Filters"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/filter/my",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get My Filters"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `sharedUsers` Returns the users that the filter is shared with. This includes users that can browse projects that the filter is shared with. If you don't specify `sharedUsers`, then the `sharedUsers` object is returned but it doesn't list any users. The list of users returned is limited to 1000, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 1000 users, use `?expand=sharedUsers[1001:2000]`.\n *  `subscriptions` Returns the users that are subscribed to the filter. If you don't specify `subscriptions`, the `subscriptions` object is returned but it doesn't list any subscriptions. The list of subscriptions returned is limited to 1000, to access additional subscriptions append `[start-index:end-index]` to the expand request. For example, to access the next 1000 subscriptions, use `?expand=subscriptions[1001:2000]`.",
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
						"Filters"
					],
					"operation": [
						"Get My Filters"
					]
				}
			}
		},
		{
			"displayName": "Include Favourites",
			"name": "includeFavourites",
			"description": "Include the user's favorite filters in the response.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeFavourites",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get My Filters"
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
						"Filters"
					],
					"operation": [
						"Get My Filters"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/filter/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
					]
				}
			}
		},
		{
			"displayName": "Filter Name",
			"name": "filterName",
			"description": "String used to perform a case-insensitive partial match with `name`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filterName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"description": "User account ID used to return filters with the matching `owner.accountId`. This parameter cannot be used with `owner`.",
			"default": "",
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
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"description": "This parameter is deprecated because of privacy changes. Use `accountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. User name used to return filters with the matching `owner.name`. This parameter cannot be used with `accountId`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "owner",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
					]
				}
			}
		},
		{
			"displayName": "Groupname",
			"name": "groupname",
			"description": "As a group's name can change, use of `groupId` is recommended to identify a group. Group name used to returns filters that are shared with a group that matches `sharePermissions.group.groupname`. This parameter cannot be used with the `groupId` parameter.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "groupname",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"description": "Group ID used to returns filters that are shared with a group that matches `sharePermissions.group.groupId`. This parameter cannot be used with the `groupname` parameter.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "groupId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"description": "Project ID used to returns filters that are shared with a project that matches `sharePermissions.project.id`.",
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
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "The list of filter IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`. Do not exceed 200 filter IDs.",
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
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "[Order](#ordering) the results by a field:\n\n *  `description` Sorts by filter description. Note that this sorting works independently of whether the expand to display the description field is in use.\n *  `favourite_count` Sorts by the count of how many users have this filter as a favorite.\n *  `is_favourite` Sorts by whether the filter is marked as a favorite.\n *  `id` Sorts by filter ID.\n *  `name` Sorts by filter name.\n *  `owner` Sorts by the ID of the filter owner.\n *  `is_shared` Sorts by whether the filter is shared.",
			"default": "name",
			"type": "options",
			"options": [
				{
					"name": "Description",
					"value": "description"
				},
				{
					"name": "Description",
					"value": "-description"
				},
				{
					"name": "Description",
					"value": "+description"
				},
				{
					"name": "Favourite Count",
					"value": "favourite_count"
				},
				{
					"name": "Favourite Count",
					"value": "-favourite_count"
				},
				{
					"name": "Favourite Count",
					"value": "+favourite_count"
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
				},
				{
					"name": "Is Favourite",
					"value": "is_favourite"
				},
				{
					"name": "Is Favourite",
					"value": "-is_favourite"
				},
				{
					"name": "Is Favourite",
					"value": "+is_favourite"
				},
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
					"name": "Owner",
					"value": "owner"
				},
				{
					"name": "Owner",
					"value": "-owner"
				},
				{
					"name": "Owner",
					"value": "+owner"
				},
				{
					"name": "Is Shared",
					"value": "is_shared"
				},
				{
					"name": "Is Shared",
					"value": "-is_shared"
				},
				{
					"name": "Is Shared",
					"value": "+is_shared"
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
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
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
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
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
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `description` Returns the description of the filter.\n *  `favourite` Returns an indicator of whether the user has set the filter as a favorite.\n *  `favouritedCount` Returns a count of how many users have set this filter as a favorite.\n *  `jql` Returns the JQL query that the filter uses.\n *  `owner` Returns the owner of the filter.\n *  `searchUrl` Returns a URL to perform the filter's JQL query.\n *  `sharePermissions` Returns the share permissions defined for the filter.\n *  `editPermissions` Returns the edit permissions defined for the filter.\n *  `isWritable` Returns whether the current user has permission to edit the filter.\n *  `subscriptions` Returns the users that are subscribed to the filter.\n *  `viewUrl` Returns a URL to view the filter.",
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
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
					]
				}
			}
		},
		{
			"displayName": "Override Share Permissions",
			"name": "overrideSharePermissions",
			"description": "EXPERIMENTAL: Whether share permissions are overridden to enable filters with any share permissions to be returned. Available to users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideSharePermissions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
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
						"Filters"
					],
					"operation": [
						"Get Filters Paginated"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/filter/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Delete Filter"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter to delete.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Delete Filter"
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
						"Filters"
					],
					"operation": [
						"Delete Filter"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/filter/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get Filter"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter to return.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get Filter"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `sharedUsers` Returns the users that the filter is shared with. This includes users that can browse projects that the filter is shared with. If you don't specify `sharedUsers`, then the `sharedUsers` object is returned but it doesn't list any users. The list of users returned is limited to 1000, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 1000 users, use `?expand=sharedUsers[1001:2000]`.\n *  `subscriptions` Returns the users that are subscribed to the filter. If you don't specify `subscriptions`, the `subscriptions` object is returned but it doesn't list any subscriptions. The list of subscriptions returned is limited to 1000, to access additional subscriptions append `[start-index:end-index]` to the expand request. For example, to access the next 1000 subscriptions, use `?expand=subscriptions[1001:2000]`.",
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
						"Filters"
					],
					"operation": [
						"Get Filter"
					]
				}
			}
		},
		{
			"displayName": "Override Share Permissions",
			"name": "overrideSharePermissions",
			"description": "EXPERIMENTAL: Whether share permissions are overridden to enable filters with any share permissions to be returned. Available to users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideSharePermissions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get Filter"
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
						"Filters"
					],
					"operation": [
						"Get Filter"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/filter/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter to update.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `sharedUsers` Returns the users that the filter is shared with. This includes users that can browse projects that the filter is shared with. If you don't specify `sharedUsers`, then the `sharedUsers` object is returned but it doesn't list any users. The list of users returned is limited to 1000, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 1000 users, use `?expand=sharedUsers[1001:2000]`.\n *  `subscriptions` Returns the users that are subscribed to the filter. If you don't specify `subscriptions`, the `subscriptions` object is returned but it doesn't list any subscriptions. The list of subscriptions returned is limited to 1000, to access additional subscriptions append `[start-index:end-index]` to the expand request. For example, to access the next 1000 subscriptions, use `?expand=subscriptions[1001:2000]`.",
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
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Override Share Permissions",
			"name": "overrideSharePermissions",
			"description": "EXPERIMENTAL: Whether share permissions are overridden to enable the addition of any share permissions to filters. Available to users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideSharePermissions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description of the filter.",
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
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Edit Permissions",
			"name": "editPermissions",
			"type": "json",
			"default": "[\n  {\n    \"group\": {},\n    \"project\": {\n      \"archivedBy\": {\n        \"applicationRoles\": {\n          \"items\": [\n            {\n              \"defaultGroups\": [\n                null\n              ],\n              \"defaultGroupsDetails\": [\n                {}\n              ],\n              \"groupDetails\": [\n                {}\n              ],\n              \"groups\": [\n                null\n              ]\n            }\n          ],\n          \"pagingCallback\": {}\n        },\n        \"avatarUrls\": {},\n        \"groups\": {\n          \"items\": [\n            {}\n          ],\n          \"pagingCallback\": {}\n        }\n      },\n      \"avatarUrls\": {},\n      \"components\": [\n        {\n          \"assignee\": {},\n          \"lead\": {},\n          \"realAssignee\": {}\n        }\n      ],\n      \"deletedBy\": {},\n      \"insight\": {},\n      \"issueTypeHierarchy\": {\n        \"levels\": [\n          {\n            \"issueTypeIds\": [\n              null\n            ]\n          }\n        ]\n      },\n      \"issueTypes\": [\n        {\n          \"scope\": {\n            \"project\": {\n              \"avatarUrls\": {},\n              \"projectCategory\": {}\n            }\n          }\n        }\n      ],\n      \"landingPageInfo\": {},\n      \"lead\": {},\n      \"permissions\": {},\n      \"projectCategory\": {},\n      \"versions\": [\n        {\n          \"issuesStatusForFixVersion\": {},\n          \"operations\": [\n            {}\n          ]\n        }\n      ]\n    },\n    \"role\": {\n      \"actors\": [\n        {\n          \"actorGroup\": {},\n          \"actorUser\": {}\n        }\n      ],\n      \"scope\": {}\n    },\n    \"user\": {\n      \"avatarUrls\": {}\n    }\n  }\n]",
			"description": "The groups and projects that can edit the filter.",
			"routing": {
				"send": {
					"property": "editPermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Favourite",
			"name": "favourite",
			"type": "boolean",
			"default": true,
			"description": "Whether the filter is selected as a favorite.",
			"routing": {
				"send": {
					"property": "favourite",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Favourited Count",
			"name": "favouritedCount",
			"type": "number",
			"default": 0,
			"description": "The count of how many users have selected this filter as a favorite, including the filter owner.",
			"routing": {
				"send": {
					"property": "favouritedCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The unique identifier for the filter.",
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
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Jql",
			"name": "jql",
			"type": "string",
			"default": "",
			"description": "The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.",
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
						"Filters"
					],
					"operation": [
						"Update Filter"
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
			"description": "The name of the filter. Must be unique.",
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
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"type": "json",
			"default": "{\n  \"applicationRoles\": {\n    \"items\": [\n      {\n        \"defaultGroups\": [\n          null\n        ],\n        \"defaultGroupsDetails\": [\n          {}\n        ],\n        \"groupDetails\": [\n          {}\n        ],\n        \"groups\": [\n          null\n        ]\n      }\n    ],\n    \"pagingCallback\": {}\n  },\n  \"avatarUrls\": {},\n  \"groups\": {\n    \"items\": [\n      {}\n    ],\n    \"pagingCallback\": {}\n  }\n}",
			"description": "A user with details as permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
			"routing": {
				"send": {
					"property": "owner",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Search URL",
			"name": "searchUrl",
			"type": "string",
			"default": "",
			"description": "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
			"routing": {
				"send": {
					"property": "searchUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Self",
			"name": "self",
			"type": "string",
			"default": "",
			"description": "The URL of the filter.",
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
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Share Permissions",
			"name": "sharePermissions",
			"type": "json",
			"default": "[\n  {\n    \"group\": {},\n    \"project\": {\n      \"archivedBy\": {\n        \"applicationRoles\": {\n          \"items\": [\n            {\n              \"defaultGroups\": [\n                null\n              ],\n              \"defaultGroupsDetails\": [\n                {}\n              ],\n              \"groupDetails\": [\n                {}\n              ],\n              \"groups\": [\n                null\n              ]\n            }\n          ],\n          \"pagingCallback\": {}\n        },\n        \"avatarUrls\": {},\n        \"groups\": {\n          \"items\": [\n            {}\n          ],\n          \"pagingCallback\": {}\n        }\n      },\n      \"avatarUrls\": {},\n      \"components\": [\n        {\n          \"assignee\": {},\n          \"lead\": {},\n          \"realAssignee\": {}\n        }\n      ],\n      \"deletedBy\": {},\n      \"insight\": {},\n      \"issueTypeHierarchy\": {\n        \"levels\": [\n          {\n            \"issueTypeIds\": [\n              null\n            ]\n          }\n        ]\n      },\n      \"issueTypes\": [\n        {\n          \"scope\": {\n            \"project\": {\n              \"avatarUrls\": {},\n              \"projectCategory\": {}\n            }\n          }\n        }\n      ],\n      \"landingPageInfo\": {},\n      \"lead\": {},\n      \"permissions\": {},\n      \"projectCategory\": {},\n      \"versions\": [\n        {\n          \"issuesStatusForFixVersion\": {},\n          \"operations\": [\n            {}\n          ]\n        }\n      ]\n    },\n    \"role\": {\n      \"actors\": [\n        {\n          \"actorGroup\": {},\n          \"actorUser\": {}\n        }\n      ],\n      \"scope\": {}\n    },\n    \"user\": {\n      \"avatarUrls\": {}\n    }\n  }\n]",
			"description": "The groups and projects that the filter is shared with.",
			"routing": {
				"send": {
					"property": "sharePermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Shared Users",
			"name": "sharedUsers",
			"type": "json",
			"default": "{\n  \"items\": [\n    {\n      \"applicationRoles\": {\n        \"items\": [\n          {\n            \"defaultGroups\": [\n              null\n            ],\n            \"defaultGroupsDetails\": [\n              {}\n            ],\n            \"groupDetails\": [\n              {}\n            ],\n            \"groups\": [\n              null\n            ]\n          }\n        ],\n        \"pagingCallback\": {}\n      },\n      \"avatarUrls\": {},\n      \"groups\": {\n        \"items\": [\n          {}\n        ],\n        \"pagingCallback\": {}\n      }\n    }\n  ]\n}",
			"description": "A paginated list of users sharing the filter. This includes users that are members of the groups or can browse the projects that the filter is shared with.",
			"routing": {
				"send": {
					"property": "sharedUsers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "Subscriptions",
			"name": "subscriptions",
			"type": "json",
			"default": "{\n  \"items\": [\n    {\n      \"group\": {},\n      \"user\": {\n        \"applicationRoles\": {\n          \"items\": [\n            {\n              \"defaultGroups\": [\n                null\n              ],\n              \"defaultGroupsDetails\": [\n                {}\n              ],\n              \"groupDetails\": [\n                {}\n              ],\n              \"groups\": [\n                null\n              ]\n            }\n          ],\n          \"pagingCallback\": {}\n        },\n        \"avatarUrls\": {},\n        \"groups\": {\n          \"items\": [\n            {}\n          ],\n          \"pagingCallback\": {}\n        }\n      }\n    }\n  ]\n}",
			"description": "A paginated list of subscriptions to a filter.",
			"routing": {
				"send": {
					"property": "subscriptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "View URL",
			"name": "viewUrl",
			"type": "string",
			"default": "",
			"description": "A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.",
			"routing": {
				"send": {
					"property": "viewUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Update Filter"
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
						"Filters"
					],
					"operation": [
						"Update Filter"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/filter/{id}/columns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Reset Columns"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Reset Columns"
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
						"Filters"
					],
					"operation": [
						"Reset Columns"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/filter/{id}/columns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get Columns"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Get Columns"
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
						"Filters"
					],
					"operation": [
						"Get Columns"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/filter/{id}/columns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Set Columns"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Set Columns"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/filter/{id}/columns<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Set Columns"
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
						"Filters"
					],
					"operation": [
						"Set Columns"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/filter/{id}/favourite",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Delete Favourite For Filter"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Delete Favourite For Filter"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `sharedUsers` Returns the users that the filter is shared with. This includes users that can browse projects that the filter is shared with. If you don't specify `sharedUsers`, then the `sharedUsers` object is returned but it doesn't list any users. The list of users returned is limited to 1000, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 1000 users, use `?expand=sharedUsers[1001:2000]`.\n *  `subscriptions` Returns the users that are subscribed to the filter. If you don't specify `subscriptions`, the `subscriptions` object is returned but it doesn't list any subscriptions. The list of subscriptions returned is limited to 1000, to access additional subscriptions append `[start-index:end-index]` to the expand request. For example, to access the next 1000 subscriptions, use `?expand=subscriptions[1001:2000]`.",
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
						"Filters"
					],
					"operation": [
						"Delete Favourite For Filter"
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
						"Filters"
					],
					"operation": [
						"Delete Favourite For Filter"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/filter/{id}/favourite",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Set Favourite For Filter"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Set Favourite For Filter"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information about filter in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `sharedUsers` Returns the users that the filter is shared with. This includes users that can browse projects that the filter is shared with. If you don't specify `sharedUsers`, then the `sharedUsers` object is returned but it doesn't list any users. The list of users returned is limited to 1000, to access additional users append `[start-index:end-index]` to the expand request. For example, to access the next 1000 users, use `?expand=sharedUsers[1001:2000]`.\n *  `subscriptions` Returns the users that are subscribed to the filter. If you don't specify `subscriptions`, the `subscriptions` object is returned but it doesn't list any subscriptions. The list of subscriptions returned is limited to 1000, to access additional subscriptions append `[start-index:end-index]` to the expand request. For example, to access the next 1000 subscriptions, use `?expand=subscriptions[1001:2000]`.",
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
						"Filters"
					],
					"operation": [
						"Set Favourite For Filter"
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
						"Filters"
					],
					"operation": [
						"Set Favourite For Filter"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/filter/{id}/owner",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Change Filter Owner"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the filter to update.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Change Filter Owner"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Account ID",
			"name": "accountId",
			"type": "string",
			"default": "",
			"description": "The account ID of the new owner.",
			"routing": {
				"send": {
					"property": "accountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"Change Filter Owner"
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
						"Filters"
					],
					"operation": [
						"Change Filter Owner"
					]
				}
			}
		},
];
