import type { INodeProperties } from 'n8n-workflow';

export const issueCustomFieldContextsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					]
				}
			},
			"options": [
				{
					"name": "Get Contexts For Field",
					"value": "Get Contexts For Field",
					"action": "Get custom field contexts",
					"description": "Returns a [paginated](#pagination) list of [ contexts](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html) for a custom field. Contexts can be returned as follows:\n\n *  With no other parameters set, all contexts.\n *  By defining `id` only, all contexts from the list of IDs.\n *  By defining `isAnyIssueType`, limit the list of contexts returned to either those that apply to all issue types (true) or those that apply to only a subset of issue types (false)\n *  By defining `isGlobalContext`, limit the list of contexts return to either those that apply to all projects (global contexts) (true) or those that apply to only a subset of projects (false).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context"
						}
					}
				},
				{
					"name": "Create Custom Field Context",
					"value": "Create Custom Field Context",
					"action": "Create custom field context",
					"description": "Creates a custom field context.\n\nIf `projectIds` is empty, a global context is created. A global context is one that applies to all project. If `issueTypeIds` is empty, the context applies to all issue types.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context"
						}
					}
				},
				{
					"name": "Get Default Values",
					"value": "Get Default Values",
					"action": "Get custom field contexts default values",
					"description": "Returns a [paginated](#pagination) list of defaults for a custom field. The results can be filtered by `contextId`, otherwise all values are returned. If no defaults are set for a context, nothing is returned.  \nThe returned object depends on type of the custom field:\n\n *  `CustomFieldContextDefaultValueDate` (type `datepicker`) for date fields.\n *  `CustomFieldContextDefaultValueDateTime` (type `datetimepicker`) for date-time fields.\n *  `CustomFieldContextDefaultValueSingleOption` (type `option.single`) for single choice select lists and radio buttons.\n *  `CustomFieldContextDefaultValueMultipleOption` (type `option.multiple`) for multiple choice select lists and checkboxes.\n *  `CustomFieldContextDefaultValueCascadingOption` (type `option.cascading`) for cascading select lists.\n *  `CustomFieldContextSingleUserPickerDefaults` (type `single.user.select`) for single users.\n *  `CustomFieldContextDefaultValueMultiUserPicker` (type `multi.user.select`) for user lists.\n *  `CustomFieldContextDefaultValueSingleGroupPicker` (type `grouppicker.single`) for single choice group pickers.\n *  `CustomFieldContextDefaultValueMultipleGroupPicker` (type `grouppicker.multiple`) for multiple choice group pickers.\n *  `CustomFieldContextDefaultValueURL` (type `url`) for URLs.\n *  `CustomFieldContextDefaultValueProject` (type `project`) for project pickers.\n *  `CustomFieldContextDefaultValueFloat` (type `float`) for floats (floating-point numbers).\n *  `CustomFieldContextDefaultValueLabels` (type `labels`) for labels.\n *  `CustomFieldContextDefaultValueTextField` (type `textfield`) for text fields.\n *  `CustomFieldContextDefaultValueTextArea` (type `textarea`) for text area fields.\n *  `CustomFieldContextDefaultValueReadOnly` (type `readonly`) for read only (text) fields.\n *  `CustomFieldContextDefaultValueMultipleVersion` (type `version.multiple`) for single choice version pickers.\n *  `CustomFieldContextDefaultValueSingleVersion` (type `version.single`) for multiple choice version pickers.\n\nForge custom fields [types](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/#data-types) are also supported, returning:\n\n *  `CustomFieldContextDefaultValueForgeStringFieldBean` (type `forge.string`) for Forge string fields.\n *  `CustomFieldContextDefaultValueForgeMultiStringFieldBean` (type `forge.string.list`) for Forge string collection fields.\n *  `CustomFieldContextDefaultValueForgeObjectFieldBean` (type `forge.object`) for Forge object fields.\n *  `CustomFieldContextDefaultValueForgeDateTimeFieldBean` (type `forge.datetime`) for Forge date-time fields.\n *  `CustomFieldContextDefaultValueForgeGroupFieldBean` (type `forge.group`) for Forge group fields.\n *  `CustomFieldContextDefaultValueForgeMultiGroupFieldBean` (type `forge.group.list`) for Forge group collection fields.\n *  `CustomFieldContextDefaultValueForgeNumberFieldBean` (type `forge.number`) for Forge number fields.\n *  `CustomFieldContextDefaultValueForgeUserFieldBean` (type `forge.user`) for Forge user fields.\n *  `CustomFieldContextDefaultValueForgeMultiUserFieldBean` (type `forge.user.list`) for Forge user collection fields.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/defaultValue"
						}
					}
				},
				{
					"name": "Set Default Values",
					"value": "Set Default Values",
					"action": "Set custom field contexts default values",
					"description": "Sets default for contexts of a custom field. Default are defined using these objects:\n\n *  `CustomFieldContextDefaultValueDate` (type `datepicker`) for date fields.\n *  `CustomFieldContextDefaultValueDateTime` (type `datetimepicker`) for date-time fields.\n *  `CustomFieldContextDefaultValueSingleOption` (type `option.single`) for single choice select lists and radio buttons.\n *  `CustomFieldContextDefaultValueMultipleOption` (type `option.multiple`) for multiple choice select lists and checkboxes.\n *  `CustomFieldContextDefaultValueCascadingOption` (type `option.cascading`) for cascading select lists.\n *  `CustomFieldContextSingleUserPickerDefaults` (type `single.user.select`) for single users.\n *  `CustomFieldContextDefaultValueMultiUserPicker` (type `multi.user.select`) for user lists.\n *  `CustomFieldContextDefaultValueSingleGroupPicker` (type `grouppicker.single`) for single choice group pickers.\n *  `CustomFieldContextDefaultValueMultipleGroupPicker` (type `grouppicker.multiple`) for multiple choice group pickers.\n *  `CustomFieldContextDefaultValueURL` (type `url`) for URLs.\n *  `CustomFieldContextDefaultValueProject` (type `project`) for project pickers.\n *  `CustomFieldContextDefaultValueFloat` (type `float`) for floats (floating-point numbers).\n *  `CustomFieldContextDefaultValueLabels` (type `labels`) for labels.\n *  `CustomFieldContextDefaultValueTextField` (type `textfield`) for text fields.\n *  `CustomFieldContextDefaultValueTextArea` (type `textarea`) for text area fields.\n *  `CustomFieldContextDefaultValueReadOnly` (type `readonly`) for read only (text) fields.\n *  `CustomFieldContextDefaultValueMultipleVersion` (type `version.multiple`) for single choice version pickers.\n *  `CustomFieldContextDefaultValueSingleVersion` (type `version.single`) for multiple choice version pickers.\n\nForge custom fields [types](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/#data-types) are also supported, returning:\n\n *  `CustomFieldContextDefaultValueForgeStringFieldBean` (type `forge.string`) for Forge string fields.\n *  `CustomFieldContextDefaultValueForgeMultiStringFieldBean` (type `forge.string.list`) for Forge string collection fields.\n *  `CustomFieldContextDefaultValueForgeObjectFieldBean` (type `forge.object`) for Forge object fields.\n *  `CustomFieldContextDefaultValueForgeDateTimeFieldBean` (type `forge.datetime`) for Forge date-time fields.\n *  `CustomFieldContextDefaultValueForgeGroupFieldBean` (type `forge.group`) for Forge group fields.\n *  `CustomFieldContextDefaultValueForgeMultiGroupFieldBean` (type `forge.group.list`) for Forge group collection fields.\n *  `CustomFieldContextDefaultValueForgeNumberFieldBean` (type `forge.number`) for Forge number fields.\n *  `CustomFieldContextDefaultValueForgeUserFieldBean` (type `forge.user`) for Forge user fields.\n *  `CustomFieldContextDefaultValueForgeMultiUserFieldBean` (type `forge.user.list`) for Forge user collection fields.\n\nOnly one type of default object can be included in a request. To remove a default for a context, set the default parameter to `null`.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/defaultValue"
						}
					}
				},
				{
					"name": "Get Issue Type Mappings For Contexts",
					"value": "Get Issue Type Mappings For Contexts",
					"action": "Get issue types for custom field context",
					"description": "Returns a [paginated](#pagination) list of context to issue type mappings for a custom field. Mappings are returned for all contexts or a list of contexts. Mappings are ordered first by context ID and then by issue type ID.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/issuetypemapping"
						}
					}
				},
				{
					"name": "Get Custom Field Contexts For Projects And Issue Types",
					"value": "Get Custom Field Contexts For Projects And Issue Types",
					"action": "Get custom field contexts for projects and issue types",
					"description": "Returns a [paginated](#pagination) list of project and issue type mappings and, for each mapping, the ID of a [custom field context](https://confluence.atlassian.com/x/k44fOw) that applies to the project and issue type.\n\nIf there is no custom field context assigned to the project then, if present, the custom field context that applies to all projects is returned if it also applies to the issue type or all issue types. If a custom field context is not found, the returned custom field context ID is `null`.\n\nDuplicate project and issue type mappings cannot be provided in the request.\n\nThe order of the returned values is the same as provided in the request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/mapping"
						}
					}
				},
				{
					"name": "Get Project Context Mapping",
					"value": "Get Project Context Mapping",
					"action": "Get project mappings for custom field context",
					"description": "Returns a [paginated](#pagination) list of context to project mappings for a custom field. The result can be filtered by `contextId`. Otherwise, all mappings are returned. Invalid IDs are ignored.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/projectmapping"
						}
					}
				},
				{
					"name": "Delete Custom Field Context",
					"value": "Delete Custom Field Context",
					"action": "Delete custom field context",
					"description": "Deletes a [ custom field context](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/{{$parameter[\"contextId\"]}}"
						}
					}
				},
				{
					"name": "Update Custom Field Context",
					"value": "Update Custom Field Context",
					"action": "Update custom field context",
					"description": "Updates a [ custom field context](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/{{$parameter[\"contextId\"]}}"
						}
					}
				},
				{
					"name": "Add Issue Types To Context",
					"value": "Add Issue Types To Context",
					"action": "Add issue types to context",
					"description": "Adds issue types to a custom field context, appending the issue types to the issue types list.\n\nA custom field context without any issue types applies to all issue types. Adding issue types to such a custom field context would result in it applying to only the listed issue types.\n\nIf any of the issue types exists in the custom field context, the operation fails and no issue types are added.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/{{$parameter[\"contextId\"]}}/issuetype"
						}
					}
				},
				{
					"name": "Remove Issue Types From Context",
					"value": "Remove Issue Types From Context",
					"action": "Remove issue types from context",
					"description": "Removes issue types from a custom field context.\n\nA custom field context without any issue types applies to all issue types.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/{{$parameter[\"contextId\"]}}/issuetype/remove"
						}
					}
				},
				{
					"name": "Assign Projects To Custom Field Context",
					"value": "Assign Projects To Custom Field Context",
					"action": "Assign custom field context to projects",
					"description": "Assigns a custom field context to projects.\n\nIf any project in the request is assigned to any context of the custom field, the operation fails.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/{{$parameter[\"contextId\"]}}/project"
						}
					}
				},
				{
					"name": "Remove Custom Field Context From Projects",
					"value": "Remove Custom Field Context From Projects",
					"action": "Remove custom field context from projects",
					"description": "Removes a custom field context from projects.\n\nA custom field context without any projects applies to all projects. Removing all projects from a custom field context would result in it applying to all projects.\n\nIf any project in the request is not assigned to the context, or the operation would result in two global contexts for the field, the operation fails.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}/context/{{$parameter[\"contextId\"]}}/project/remove"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/field/{fieldId}/context",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Contexts For Field"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Contexts For Field"
					]
				}
			}
		},
		{
			"displayName": "Is Any Issue Type",
			"name": "isAnyIssueType",
			"description": "Whether to return contexts that apply to all issue types.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "isAnyIssueType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Contexts For Field"
					]
				}
			}
		},
		{
			"displayName": "Is Global Context",
			"name": "isGlobalContext",
			"description": "Whether to return contexts that apply to all projects.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "isGlobalContext",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Contexts For Field"
					]
				}
			}
		},
		{
			"displayName": "Context ID",
			"name": "contextId",
			"description": "The list of context IDs. To include multiple contexts, separate IDs with ampersand: `contextId=10000&contextId=10001`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "contextId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Contexts For Field"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Contexts For Field"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Contexts For Field"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Contexts For Field"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/field/{fieldId}/context",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Create Custom Field Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Create Custom Field Context"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the context.",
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Create Custom Field Context"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The ID of the context.",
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Create Custom Field Context"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Ids",
			"name": "issueTypeIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of issue types IDs for the context. If the list is empty, the context refers to all issue types.",
			"routing": {
				"send": {
					"property": "issueTypeIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Create Custom Field Context"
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
			"description": "The name of the context.",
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Create Custom Field Context"
					]
				}
			}
		},
		{
			"displayName": "Project Ids",
			"name": "projectIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of project IDs associated with the context. If the list is empty, the context is global.",
			"routing": {
				"send": {
					"property": "projectIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Create Custom Field Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Create Custom Field Context"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/field/{fieldId}/context/defaultValue",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Default Values"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "fieldId",
			"required": true,
			"description": "The ID of the custom field, for example `customfield\\_10000`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Default Values"
					]
				}
			}
		},
		{
			"displayName": "Context ID",
			"name": "contextId",
			"description": "The IDs of the contexts.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "contextId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Default Values"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Default Values"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Default Values"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Default Values"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/field/{fieldId}/context/defaultValue",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Set Default Values"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Set Default Values"
					]
				}
			}
		},
		{
			"displayName": "Default Values",
			"name": "defaultValues",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "defaultValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Set Default Values"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Set Default Values"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/field/{fieldId}/context/issuetypemapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Issue Type Mappings For Contexts"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Issue Type Mappings For Contexts"
					]
				}
			}
		},
		{
			"displayName": "Context ID",
			"name": "contextId",
			"description": "The ID of the context. To include multiple contexts, provide an ampersand-separated list. For example, `contextId=10001&contextId=10002`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "contextId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Issue Type Mappings For Contexts"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Issue Type Mappings For Contexts"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Issue Type Mappings For Contexts"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Issue Type Mappings For Contexts"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/field/{fieldId}/context/mapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Custom Field Contexts For Projects And Issue Types"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Custom Field Contexts For Projects And Issue Types"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Custom Field Contexts For Projects And Issue Types"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Custom Field Contexts For Projects And Issue Types"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Mappings",
			"name": "mappings",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The project and issue type mappings.",
			"routing": {
				"send": {
					"property": "mappings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Custom Field Contexts For Projects And Issue Types"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Custom Field Contexts For Projects And Issue Types"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/field/{fieldId}/context/projectmapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Project Context Mapping"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "fieldId",
			"required": true,
			"description": "The ID of the custom field, for example `customfield\\_10000`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Project Context Mapping"
					]
				}
			}
		},
		{
			"displayName": "Context ID",
			"name": "contextId",
			"description": "The list of context IDs. To include multiple context, separate IDs with ampersand: `contextId=10000&contextId=10001`.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "contextId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Project Context Mapping"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Project Context Mapping"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Project Context Mapping"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Get Project Context Mapping"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/field/{fieldId}/context/{contextId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Delete Custom Field Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Delete Custom Field Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Delete Custom Field Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Delete Custom Field Context"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/field/{fieldId}/context/{contextId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Update Custom Field Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Update Custom Field Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Update Custom Field Context"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the custom field context. The maximum length is 255 characters.",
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Update Custom Field Context"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the custom field context. The name must be unique. The maximum length is 255 characters.",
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Update Custom Field Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Update Custom Field Context"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/field/{fieldId}/context/{contextId}/issuetype",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Add Issue Types To Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Add Issue Types To Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Add Issue Types To Context"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Issue Type Ids",
			"name": "issueTypeIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of issue type IDs.",
			"routing": {
				"send": {
					"property": "issueTypeIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Add Issue Types To Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Add Issue Types To Context"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/field/{fieldId}/context/{contextId}/issuetype/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Remove Issue Types From Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Remove Issue Types From Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Remove Issue Types From Context"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Issue Type Ids",
			"name": "issueTypeIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of issue type IDs.",
			"routing": {
				"send": {
					"property": "issueTypeIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Remove Issue Types From Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Remove Issue Types From Context"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/field/{fieldId}/context/{contextId}/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Assign Projects To Custom Field Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Assign Projects To Custom Field Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Assign Projects To Custom Field Context"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Ids",
			"name": "projectIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The IDs of projects.",
			"routing": {
				"send": {
					"property": "projectIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Assign Projects To Custom Field Context"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Assign Projects To Custom Field Context"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/field/{fieldId}/context/{contextId}/project/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Remove Custom Field Context From Projects"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Remove Custom Field Context From Projects"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Remove Custom Field Context From Projects"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project Ids",
			"name": "projectIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The IDs of projects.",
			"routing": {
				"send": {
					"property": "projectIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Remove Custom Field Context From Projects"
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
						"Issue Custom Field Contexts"
					],
					"operation": [
						"Remove Custom Field Context From Projects"
					]
				}
			}
		},
];
