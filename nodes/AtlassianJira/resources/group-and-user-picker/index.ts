import type { INodeProperties } from 'n8n-workflow';

export const groupAndUserPickerDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Group And User Picker"
					]
				}
			},
			"options": [
				{
					"name": "Find Users And Groups",
					"value": "Find Users And Groups",
					"action": "Find users and groups",
					"description": "Returns a list of users and groups matching a string. The string is used:\n\n *  for users, to find a case-insensitive match with display name and e-mail address. Note that if a user has hidden their email address in their user profile, partial matches of the email address will not find the user. An exact match is required.\n *  for groups, to find a case-sensitive match with group name.\n\nFor example, if the string *tin* is used, records with the display name *Tina*, email address *sarah@tinplatetraining.com*, and the group *accounting* would be returned.\n\nOptionally, the search can be refined to:\n\n *  the projects and issue types associated with a custom field, such as a user picker. The search can then be further refined to return only users and groups that have permission to view specific:\n    \n     *  projects.\n     *  issue types.\n    \n    If multiple projects or issue types are specified, they must be a subset of those enabled for the custom field or no results are returned. For example, if a field is enabled for projects A, B, and C then the search could be limited to projects B and C. However, if the search is limited to projects B and D, nothing is returned.\n *  not return Connect app users and groups.\n *  return groups that have a case-insensitive match with the query.\n\nThe primary use case for this resource is to populate a picker field suggestion list with users or groups. To this end, the returned object includes an `html` field for each list. This field highlights the matched query term in the item name with the HTML strong tag. Also, each list is wrapped in a response object that contains a header for use in a picker, specifically *Showing X of Y matching groups*.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/yodKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/groupuserpicker"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/groupuserpicker",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group And User Picker"
					],
					"operation": [
						"Find Users And Groups"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"required": true,
			"description": "The search string.",
			"default": "",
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
						"Group And User Picker"
					],
					"operation": [
						"Find Users And Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return in each list.",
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
						"Group And User Picker"
					],
					"operation": [
						"Find Users And Groups"
					]
				}
			}
		},
		{
			"displayName": "Show Avatar",
			"name": "showAvatar",
			"description": "Whether the user avatar should be returned. If an invalid value is provided, the default value is used.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showAvatar",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group And User Picker"
					],
					"operation": [
						"Find Users And Groups"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "fieldId",
			"description": "The custom field ID of the field this request is for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fieldId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group And User Picker"
					],
					"operation": [
						"Find Users And Groups"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"description": "The ID of a project that returned users and groups must have permission to view. To include multiple projects, provide an ampersand-separated list. For example, `projectId=10000&projectId=10001`. This parameter is only used when `fieldId` is present.",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Group And User Picker"
					],
					"operation": [
						"Find Users And Groups"
					]
				}
			}
		},
		{
			"displayName": "Issue Type ID",
			"name": "issueTypeId",
			"description": "The ID of an issue type that returned users and groups must have permission to view. To include multiple issue types, provide an ampersand-separated list. For example, `issueTypeId=10000&issueTypeId=10001`. Special values, such as `-1` (all standard issue types) and `-2` (all subtask issue types), are supported. This parameter is only used when `fieldId` is present.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "issueTypeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group And User Picker"
					],
					"operation": [
						"Find Users And Groups"
					]
				}
			}
		},
		{
			"displayName": "Avatar Size",
			"name": "avatarSize",
			"description": "The size of the avatar to return. If an invalid value is provided, the default value is used.",
			"default": "xsmall",
			"type": "options",
			"options": [
				{
					"name": "Xsmall",
					"value": "xsmall"
				},
				{
					"name": "Xsmall 2 X",
					"value": "xsmall@2x"
				},
				{
					"name": "Xsmall 3 X",
					"value": "xsmall@3x"
				},
				{
					"name": "Small",
					"value": "small"
				},
				{
					"name": "Small 2 X",
					"value": "small@2x"
				},
				{
					"name": "Small 3 X",
					"value": "small@3x"
				},
				{
					"name": "Medium",
					"value": "medium"
				},
				{
					"name": "Medium 2 X",
					"value": "medium@2x"
				},
				{
					"name": "Medium 3 X",
					"value": "medium@3x"
				},
				{
					"name": "Large",
					"value": "large"
				},
				{
					"name": "Large 2 X",
					"value": "large@2x"
				},
				{
					"name": "Large 3 X",
					"value": "large@3x"
				},
				{
					"name": "Xlarge",
					"value": "xlarge"
				},
				{
					"name": "Xlarge 2 X",
					"value": "xlarge@2x"
				},
				{
					"name": "Xlarge 3 X",
					"value": "xlarge@3x"
				},
				{
					"name": "Xxlarge",
					"value": "xxlarge"
				},
				{
					"name": "Xxlarge 2 X",
					"value": "xxlarge@2x"
				},
				{
					"name": "Xxlarge 3 X",
					"value": "xxlarge@3x"
				},
				{
					"name": "Xxxlarge",
					"value": "xxxlarge"
				},
				{
					"name": "Xxxlarge 2 X",
					"value": "xxxlarge@2x"
				},
				{
					"name": "Xxxlarge 3 X",
					"value": "xxxlarge@3x"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "avatarSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group And User Picker"
					],
					"operation": [
						"Find Users And Groups"
					]
				}
			}
		},
		{
			"displayName": "Case Insensitive",
			"name": "caseInsensitive",
			"description": "Whether the search for groups should be case insensitive.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "caseInsensitive",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group And User Picker"
					],
					"operation": [
						"Find Users And Groups"
					]
				}
			}
		},
		{
			"displayName": "Exclude Connect Addons",
			"name": "excludeConnectAddons",
			"description": "Whether Connect app users and groups should be excluded from the search results. If an invalid value is provided, the default value is used.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "excludeConnectAddons",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Group And User Picker"
					],
					"operation": [
						"Find Users And Groups"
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
						"Group And User Picker"
					],
					"operation": [
						"Find Users And Groups"
					]
				}
			}
		},
];
