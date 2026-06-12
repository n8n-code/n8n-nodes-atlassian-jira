import type { INodeProperties } from 'n8n-workflow';

export const issueCustomFieldOptionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					]
				}
			},
			"options": [
				{
					"name": "Get Custom Field Option",
					"value": "Get Custom Field Option",
					"action": "Get custom field option",
					"description": "Returns a custom field option. For example, an option in a select list.\n\nNote that this operation **only works for issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource**, it cannot be used with issue field select list options created by Connect apps.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The custom field option is returned as follows:\n\n *  if the user has the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  if the user has the *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the custom field is used in, and the field is visible in at least one layout the user has permission to view.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/customFieldOption/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Options For Context",
					"value": "Get Options For Context",
					"action": "Get custom field options (context)",
					"description": "Returns a [paginated](#pagination) list of all custom field option for a context. Options are returned first then cascading options, in the order they display in Jira.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/{{$parameter[\"contextId\"]}}/option"
						}
					}
				},
				{
					"name": "Create Custom Field Option",
					"value": "Create Custom Field Option",
					"action": "Create custom field options (context)",
					"description": "Creates options and, where the custom select field is of the type Select List (cascading), cascading options for a custom select field. The options are added to a context of the field.\n\nThe maximum number of options that can be created per request is 1000 and each field can have a maximum of 10000 options.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/{{$parameter[\"contextId\"]}}/option"
						}
					}
				},
				{
					"name": "Update Custom Field Option",
					"value": "Update Custom Field Option",
					"action": "Update custom field options (context)",
					"description": "Updates the options of a custom field.\n\nIf any of the options are not found, no options are updated. Options where the values in the request match the current values aren't updated and aren't reported in the response.\n\nNote that this operation **only works for issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource**, it cannot be used with issue field select list options created by Connect apps.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/{{$parameter[\"contextId\"]}}/option"
						}
					}
				},
				{
					"name": "Reorder Custom Field Options",
					"value": "Reorder Custom Field Options",
					"action": "Reorder custom field options (context)",
					"description": "Changes the order of custom field options or cascading options in a context.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/{{$parameter[\"contextId\"]}}/option/move"
						}
					}
				},
				{
					"name": "Delete Custom Field Option",
					"value": "Delete Custom Field Option",
					"action": "Delete custom field options (context)",
					"description": "Deletes a custom field option.\n\nOptions with cascading options cannot be deleted without deleting the cascading options first.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/{{$parameter[\"contextId\"]}}/option/{{$parameter[\"optionId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/customFieldOption/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Get Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the custom field option.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Get Custom Field Option"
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
						"Issue Custom Field Options"
					],
					"operation": [
						"Get Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/field/{fieldId}/context/{contextId}/option",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Get Options For Context"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "fieldId",
			"required": true,
			"description": "The ID of the custom field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Get Options For Context"
					]
				}
			}
		},
		{
			"displayName": "Context ID",
			"name": "contextId",
			"required": true,
			"description": "The ID of the context.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Get Options For Context"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "optionId",
			"description": "The ID of the option.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "optionId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Get Options For Context"
					]
				}
			}
		},
		{
			"displayName": "Only Options",
			"name": "onlyOptions",
			"description": "Whether only options are returned.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "onlyOptions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Get Options For Context"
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
						"Issue Custom Field Options"
					],
					"operation": [
						"Get Options For Context"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 100,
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
						"Issue Custom Field Options"
					],
					"operation": [
						"Get Options For Context"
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
						"Issue Custom Field Options"
					],
					"operation": [
						"Get Options For Context"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/field/{fieldId}/context/{contextId}/option",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Create Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "fieldId",
			"required": true,
			"description": "The ID of the custom field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Create Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "Context ID",
			"name": "contextId",
			"required": true,
			"description": "The ID of the context.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Create Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "Options",
			"name": "options",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Details of options to create.",
			"routing": {
				"send": {
					"property": "options",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Create Custom Field Option"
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
						"Issue Custom Field Options"
					],
					"operation": [
						"Create Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/field/{fieldId}/context/{contextId}/option",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Update Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "fieldId",
			"required": true,
			"description": "The ID of the custom field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Update Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "Context ID",
			"name": "contextId",
			"required": true,
			"description": "The ID of the context.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Update Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "Options",
			"name": "options",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Details of the options to update.",
			"routing": {
				"send": {
					"property": "options",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Update Custom Field Option"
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
						"Issue Custom Field Options"
					],
					"operation": [
						"Update Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/field/{fieldId}/context/{contextId}/option/move",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Reorder Custom Field Options"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "fieldId",
			"required": true,
			"description": "The ID of the custom field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Reorder Custom Field Options"
					]
				}
			}
		},
		{
			"displayName": "Context ID",
			"name": "contextId",
			"required": true,
			"description": "The ID of the context.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Reorder Custom Field Options"
					]
				}
			}
		},
		{
			"displayName": "After",
			"name": "after",
			"type": "string",
			"default": "",
			"description": "The ID of the custom field option or cascading option to place the moved options after. Required if `position` isn't provided.",
			"routing": {
				"send": {
					"property": "after",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Reorder Custom Field Options"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Custom Field Option Ids",
			"name": "customFieldOptionIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of IDs of custom field options to move. The order of the custom field option IDs in the list is the order they are given after the move. The list must contain custom field options or cascading options, but not both.",
			"routing": {
				"send": {
					"property": "customFieldOptionIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Reorder Custom Field Options"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"type": "options",
			"default": "First",
			"description": "The position the custom field options should be moved to. Required if `after` isn't provided.",
			"options": [
				{
					"name": "First",
					"value": "First"
				},
				{
					"name": "Last",
					"value": "Last"
				}
			],
			"routing": {
				"send": {
					"property": "position",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Reorder Custom Field Options"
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
						"Issue Custom Field Options"
					],
					"operation": [
						"Reorder Custom Field Options"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/field/{fieldId}/context/{contextId}/option/{optionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Delete Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "fieldId",
			"required": true,
			"description": "The ID of the custom field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Delete Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "Context ID",
			"name": "contextId",
			"required": true,
			"description": "The ID of the context from which an option should be deleted.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Delete Custom Field Option"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "optionId",
			"required": true,
			"description": "The ID of the option to delete.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Options"
					],
					"operation": [
						"Delete Custom Field Option"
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
						"Issue Custom Field Options"
					],
					"operation": [
						"Delete Custom Field Option"
					]
				}
			}
		},
];
