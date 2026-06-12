import type { INodeProperties } from 'n8n-workflow';

export const issueCustomFieldOptionsAppsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					]
				}
			},
			"options": [
				{
					"name": "Get All Issue Field Options",
					"value": "Get All Issue Field Options",
					"action": "Get all issue field options",
					"description": "Returns a [paginated](#pagination) list of all the options of a select list issue field. A select list issue field is a type of [issue field](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field/) that enables a user to select a value from a list of options.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldKey\"]}}/option"
						}
					}
				},
				{
					"name": "Create Issue Field Option",
					"value": "Create Issue Field Option",
					"action": "Create issue field option",
					"description": "Creates an option for a select list issue field.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldKey\"]}}/option"
						}
					}
				},
				{
					"name": "Get Selectable Issue Field Options",
					"value": "Get Selectable Issue Field Options",
					"action": "Get selectable issue field options",
					"description": "Returns a [paginated](#pagination) list of options for a select list issue field that can be viewed and selected by the user.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldKey\"]}}/option/suggestions/edit"
						}
					}
				},
				{
					"name": "Get Visible Issue Field Options",
					"value": "Get Visible Issue Field Options",
					"action": "Get visible issue field options",
					"description": "Returns a [paginated](#pagination) list of options for a select list issue field that can be viewed by the user.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldKey\"]}}/option/suggestions/search"
						}
					}
				},
				{
					"name": "Delete Issue Field Option",
					"value": "Delete Issue Field Option",
					"action": "Delete issue field option",
					"description": "Deletes an option from a select list issue field.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldKey\"]}}/option/{{$parameter[\"optionId\"]}}"
						}
					}
				},
				{
					"name": "Get Issue Field Option",
					"value": "Get Issue Field Option",
					"action": "Get issue field option",
					"description": "Returns an option from a select list issue field.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldKey\"]}}/option/{{$parameter[\"optionId\"]}}"
						}
					}
				},
				{
					"name": "Update Issue Field Option",
					"value": "Update Issue Field Option",
					"action": "Update issue field option",
					"description": "Updates or creates an option for a select list issue field. This operation requires that the option ID is provided when creating an option, therefore, the option ID needs to be specified as a path and body parameter. The option ID provided in the path and body must be identical.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldKey\"]}}/option/{{$parameter[\"optionId\"]}}"
						}
					}
				},
				{
					"name": "Replace Issue Field Option",
					"value": "Replace Issue Field Option",
					"action": "Replace issue field option",
					"description": "Deselects an issue-field select-list option from all issues where it is selected. A different option can be selected to replace the deselected option. The update can also be limited to a smaller set of issues by using a JQL query.\n\nConnect and Forge app users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) can override the screen security configuration using `overrideScreenSecurity` and `overrideEditableFlag`.\n\nThis is an [asynchronous operation](#async). The response object contains a link to the long-running task.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldKey\"]}}/option/{{$parameter[\"optionId\"]}}/issue"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/field/{fieldKey}/option",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get All Issue Field Options"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get All Issue Field Options"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get All Issue Field Options"
					]
				}
			}
		},
		{
			"displayName": "Field Key",
			"name": "fieldKey",
			"required": true,
			"description": "The field key is specified in the following format: **$(app-key)\\_\\_$(field-key)**. For example, *example-add-on\\_\\_example-issue-field*. To determine the `fieldKey` value, do one of the following:\n\n *  open the app's plugin descriptor, then **app-key** is the key at the top and **field-key** is the key in the `jiraIssueFields` module. **app-key** can also be found in the app listing in the Atlassian Universal Plugin Manager.\n *  run [Get fields](#api-rest-api-3-field-get) and in the field details the value is returned in `key`. For example, `\"key\": \"teams-add-on__team-issue-field\"`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get All Issue Field Options"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get All Issue Field Options"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/field/{fieldKey}/option",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Create Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Field Key",
			"name": "fieldKey",
			"required": true,
			"description": "The field key is specified in the following format: **$(app-key)\\_\\_$(field-key)**. For example, *example-add-on\\_\\_example-issue-field*. To determine the `fieldKey` value, do one of the following:\n\n *  open the app's plugin descriptor, then **app-key** is the key at the top and **field-key** is the key in the `jiraIssueFields` module. **app-key** can also be found in the app listing in the Atlassian Universal Plugin Manager.\n *  run [Get fields](#api-rest-api-3-field-get) and in the field details the value is returned in `key`. For example, `\"key\": \"teams-add-on__team-issue-field\"`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Create Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Config",
			"name": "config",
			"type": "json",
			"default": "{\n  \"attributes\": [\n    null\n  ],\n  \"scope\": {\n    \"global\": {\n      \"attributes\": [\n        null\n      ]\n    },\n    \"projects\": [\n      null\n    ],\n    \"projects2\": [\n      {\n        \"attributes\": [\n          null\n        ]\n      }\n    ]\n  }\n}",
			"description": "Details of the projects the option is available in.",
			"routing": {
				"send": {
					"property": "config",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Create Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"type": "json",
			"default": "{}",
			"description": "The properties of the option as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/) are defined in the descriptor for the issue field module.",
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Create Issue Field Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "",
			"description": "The option's name, which is displayed in Jira.",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Create Issue Field Option"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Create Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/field/{fieldKey}/option/suggestions/edit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Selectable Issue Field Options"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Selectable Issue Field Options"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Selectable Issue Field Options"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"description": "Filters the results to options that are only available in the specified project.",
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Selectable Issue Field Options"
					]
				}
			}
		},
		{
			"displayName": "Field Key",
			"name": "fieldKey",
			"required": true,
			"description": "The field key is specified in the following format: **$(app-key)\\_\\_$(field-key)**. For example, *example-add-on\\_\\_example-issue-field*. To determine the `fieldKey` value, do one of the following:\n\n *  open the app's plugin descriptor, then **app-key** is the key at the top and **field-key** is the key in the `jiraIssueFields` module. **app-key** can also be found in the app listing in the Atlassian Universal Plugin Manager.\n *  run [Get fields](#api-rest-api-3-field-get) and in the field details the value is returned in `key`. For example, `\"key\": \"teams-add-on__team-issue-field\"`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Selectable Issue Field Options"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Selectable Issue Field Options"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/field/{fieldKey}/option/suggestions/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Visible Issue Field Options"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Visible Issue Field Options"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 0,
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Visible Issue Field Options"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"description": "Filters the results to options that are only available in the specified project.",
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Visible Issue Field Options"
					]
				}
			}
		},
		{
			"displayName": "Field Key",
			"name": "fieldKey",
			"required": true,
			"description": "The field key is specified in the following format: **$(app-key)\\_\\_$(field-key)**. For example, *example-add-on\\_\\_example-issue-field*. To determine the `fieldKey` value, do one of the following:\n\n *  open the app's plugin descriptor, then **app-key** is the key at the top and **field-key** is the key in the `jiraIssueFields` module. **app-key** can also be found in the app listing in the Atlassian Universal Plugin Manager.\n *  run [Get fields](#api-rest-api-3-field-get) and in the field details the value is returned in `key`. For example, `\"key\": \"teams-add-on__team-issue-field\"`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Visible Issue Field Options"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Visible Issue Field Options"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/field/{fieldKey}/option/{optionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Delete Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Field Key",
			"name": "fieldKey",
			"required": true,
			"description": "The field key is specified in the following format: **$(app-key)\\_\\_$(field-key)**. For example, *example-add-on\\_\\_example-issue-field*. To determine the `fieldKey` value, do one of the following:\n\n *  open the app's plugin descriptor, then **app-key** is the key at the top and **field-key** is the key in the `jiraIssueFields` module. **app-key** can also be found in the app listing in the Atlassian Universal Plugin Manager.\n *  run [Get fields](#api-rest-api-3-field-get) and in the field details the value is returned in `key`. For example, `\"key\": \"teams-add-on__team-issue-field\"`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Delete Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "optionId",
			"required": true,
			"description": "The ID of the option to be deleted.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Delete Issue Field Option"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Delete Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/field/{fieldKey}/option/{optionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Field Key",
			"name": "fieldKey",
			"required": true,
			"description": "The field key is specified in the following format: **$(app-key)\\_\\_$(field-key)**. For example, *example-add-on\\_\\_example-issue-field*. To determine the `fieldKey` value, do one of the following:\n\n *  open the app's plugin descriptor, then **app-key** is the key at the top and **field-key** is the key in the `jiraIssueFields` module. **app-key** can also be found in the app listing in the Atlassian Universal Plugin Manager.\n *  run [Get fields](#api-rest-api-3-field-get) and in the field details the value is returned in `key`. For example, `\"key\": \"teams-add-on__team-issue-field\"`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "optionId",
			"required": true,
			"description": "The ID of the option to be returned.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Issue Field Option"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Get Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/field/{fieldKey}/option/{optionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Update Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Field Key",
			"name": "fieldKey",
			"required": true,
			"description": "The field key is specified in the following format: **$(app-key)\\_\\_$(field-key)**. For example, *example-add-on\\_\\_example-issue-field*. To determine the `fieldKey` value, do one of the following:\n\n *  open the app's plugin descriptor, then **app-key** is the key at the top and **field-key** is the key in the `jiraIssueFields` module. **app-key** can also be found in the app listing in the Atlassian Universal Plugin Manager.\n *  run [Get fields](#api-rest-api-3-field-get) and in the field details the value is returned in `key`. For example, `\"key\": \"teams-add-on__team-issue-field\"`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Update Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "optionId",
			"required": true,
			"description": "The ID of the option to be updated.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Update Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Config",
			"name": "config",
			"type": "json",
			"default": "{\n  \"attributes\": [\n    null\n  ],\n  \"scope\": {\n    \"global\": {\n      \"attributes\": [\n        null\n      ]\n    },\n    \"projects\": [\n      null\n    ],\n    \"projects2\": [\n      {\n        \"attributes\": [\n          null\n        ]\n      }\n    ]\n  }\n}",
			"description": "Details of the projects the option is available in.",
			"routing": {
				"send": {
					"property": "config",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Update Issue Field Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "The unique identifier for the option. This is only unique within the select field's set of options.",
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Update Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"type": "json",
			"default": "{}",
			"description": "The properties of the object, as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see [Issue Field Option Property Index](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/)) are defined in the descriptor for the issue field module.",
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Update Issue Field Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "",
			"description": "The option's name, which is displayed in Jira.",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Update Issue Field Option"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Update Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/field/{fieldKey}/option/{optionId}/issue",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Replace Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Replace With",
			"name": "replaceWith",
			"description": "The ID of the option that will replace the currently selected option.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "replaceWith",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Replace Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Jql",
			"name": "jql",
			"description": "A JQL query that specifies the issues to be updated. For example, *project=10000*.",
			"default": "",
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Replace Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Override Screen Security",
			"name": "overrideScreenSecurity",
			"description": "Whether screen security is overridden to enable hidden fields to be edited. Available to Connect and Forge app users with admin permission.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "overrideScreenSecurity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Replace Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Override Editable Flag",
			"name": "overrideEditableFlag",
			"description": "Whether screen security is overridden to enable uneditable fields to be edited. Available to Connect and Forge app users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Replace Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Field Key",
			"name": "fieldKey",
			"required": true,
			"description": "The field key is specified in the following format: **$(app-key)\\_\\_$(field-key)**. For example, *example-add-on\\_\\_example-issue-field*. To determine the `fieldKey` value, do one of the following:\n\n *  open the app's plugin descriptor, then **app-key** is the key at the top and **field-key** is the key in the `jiraIssueFields` module. **app-key** can also be found in the app listing in the Atlassian Universal Plugin Manager.\n *  run [Get fields](#api-rest-api-3-field-get) and in the field details the value is returned in `key`. For example, `\"key\": \"teams-add-on__team-issue-field\"`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Replace Issue Field Option"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "optionId",
			"required": true,
			"description": "The ID of the option to be deselected.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Replace Issue Field Option"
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
						"Issue Custom Field Options Apps"
					],
					"operation": [
						"Replace Issue Field Option"
					]
				}
			}
		},
];
