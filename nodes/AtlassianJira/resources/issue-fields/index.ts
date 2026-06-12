import type { INodeProperties } from 'n8n-workflow';

export const issueFieldsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					]
				}
			},
			"options": [
				{
					"name": "Get Fields",
					"value": "Get Fields",
					"action": "Get fields",
					"description": "Returns system and custom issue fields according to the following rules:\n\n *  Fields that cannot be added to the issue navigator are always returned.\n *  Fields that cannot be placed on an issue screen are always returned.\n *  Fields that depend on global Jira settings are only returned if the setting is enabled. That is, timetracking fields, subtasks, votes, and watches.\n *  For all other fields, this operation only returns the fields that the user has permission to view (that is, the field is used in at least one project that the user has *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.)\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field"
						}
					}
				},
				{
					"name": "Create Custom Field",
					"value": "Create Custom Field",
					"action": "Create custom field",
					"description": "Creates a custom field.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/field"
						}
					}
				},
				{
					"name": "Get Fields Paginated",
					"value": "Get Fields Paginated",
					"action": "Get fields paginated",
					"description": "Returns a [paginated](#pagination) list of fields for Classic Jira projects. The list can include:\n\n *  all fields\n *  specific fields, by defining `id`\n *  fields that contain a string in the field name or description, by defining `query`\n *  specific fields that contain a string in the field name or description, by defining `id` and `query`\n\nOnly custom fields can be queried, `type` must be set to `custom`.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field/search"
						}
					}
				},
				{
					"name": "Get Trashed Fields Paginated",
					"value": "Get Trashed Fields Paginated",
					"action": "Get fields in trash paginated",
					"description": "Returns a [paginated](#pagination) list of fields in the trash. The list may be restricted to fields whose field name or description partially match a string.\n\nOnly custom fields can be queried, `type` must be set to `custom`.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/field/search/trashed"
						}
					}
				},
				{
					"name": "Update Custom Field",
					"value": "Update Custom Field",
					"action": "Update custom field",
					"description": "Updates a custom field.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/field/{{$parameter[\"fieldId\"]}}"
						}
					}
				},
				{
					"name": "Delete Custom Field",
					"value": "Delete Custom Field",
					"action": "Delete custom field",
					"description": "Deletes a custom field. The custom field is deleted whether it is in the trash or not. See [Edit or delete a custom field](https://confluence.atlassian.com/x/Z44fOw) for more information on trashing and deleting custom fields.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/field/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Restore Custom Field",
					"value": "Restore Custom Field",
					"action": "Restore custom field from trash",
					"description": "Restores a custom field from trash. See [Edit or delete a custom field](https://confluence.atlassian.com/x/Z44fOw) for more information on trashing and deleting custom fields.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/field/{{$parameter[\"id\"]}}/restore"
						}
					}
				},
				{
					"name": "Trash Custom Field",
					"value": "Trash Custom Field",
					"action": "Move custom field to trash",
					"description": "Moves a custom field to trash. See [Edit or delete a custom field](https://confluence.atlassian.com/x/Z44fOw) for more information on trashing and deleting custom fields.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/field/{{$parameter[\"id\"]}}/trash"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/field",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Get Fields"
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
						"Issue Fields"
					],
					"operation": [
						"Get Fields"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/field",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Create Custom Field"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the custom field, which is displayed in Jira.",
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
						"Issue Fields"
					],
					"operation": [
						"Create Custom Field"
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
			"description": "The name of the custom field, which is displayed in Jira. This is not the unique identifier.",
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
						"Issue Fields"
					],
					"operation": [
						"Create Custom Field"
					]
				}
			}
		},
		{
			"displayName": "Searcher Key",
			"name": "searcherKey",
			"type": "options",
			"default": "com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher",
			"description": "The searcher defines the way the field is searched in Jira. For example, *com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher*.  \nThe search UI (basic search and JQL search) will display different operations and values for the field, based on the field searcher. You must specify a searcher that is valid for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`\n\nIf no searcher is provided, the field isn't searchable. However, [Forge custom fields](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-) have a searcher set automatically, so are always searchable.",
			"options": [
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Cascadingselectsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Daterange",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:daterange"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Datetimerange",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:datetimerange"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Exactnumber",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:exactnumber"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Exacttextsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Grouppickersearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Labelsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Multiselectsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Numberrange",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:numberrange"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Projectsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Textsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:textsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Userpickergroupsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Versionsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher"
				}
			],
			"routing": {
				"send": {
					"property": "searcherKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Create Custom Field"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "string",
			"default": "",
			"description": "The type of the custom field. These built-in custom field types are available:\n\n *  `cascadingselect`: Enables values to be selected from two levels of select lists (value: `com.atlassian.jira.plugin.system.customfieldtypes:cascadingselect`)\n *  `datepicker`: Stores a date using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:datepicker`)\n *  `datetime`: Stores a date with a time component (value: `com.atlassian.jira.plugin.system.customfieldtypes:datetime`)\n *  `float`: Stores and validates a numeric (floating point) input (value: `com.atlassian.jira.plugin.system.customfieldtypes:float`)\n *  `grouppicker`: Stores a user group using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:grouppicker`)\n *  `importid`: A read-only field that stores the ID the issue had in the system it was imported from (value: `com.atlassian.jira.plugin.system.customfieldtypes:importid`)\n *  `labels`: Stores labels (value: `com.atlassian.jira.plugin.system.customfieldtypes:labels`)\n *  `multicheckboxes`: Stores multiple values using checkboxes (value: ``)\n *  `multigrouppicker`: Stores multiple user groups using a picker control (value: ``)\n *  `multiselect`: Stores multiple values using a select list (value: `com.atlassian.jira.plugin.system.customfieldtypes:multicheckboxes`)\n *  `multiuserpicker`: Stores multiple users using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multigrouppicker`)\n *  `multiversion`: Stores multiple versions from the versions available in a project using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:multiversion`)\n *  `project`: Stores a project from a list of projects that the user is permitted to view (value: `com.atlassian.jira.plugin.system.customfieldtypes:project`)\n *  `radiobuttons`: Stores a value using radio buttons (value: `com.atlassian.jira.plugin.system.customfieldtypes:radiobuttons`)\n *  `readonlyfield`: Stores a read-only text value, which can only be populated via the API (value: `com.atlassian.jira.plugin.system.customfieldtypes:readonlyfield`)\n *  `select`: Stores a value from a configurable list of options (value: `com.atlassian.jira.plugin.system.customfieldtypes:select`)\n *  `textarea`: Stores a long text string using a multiline text area (value: `com.atlassian.jira.plugin.system.customfieldtypes:textarea`)\n *  `textfield`: Stores a text string using a single-line text box (value: `com.atlassian.jira.plugin.system.customfieldtypes:textfield`)\n *  `url`: Stores a URL (value: `com.atlassian.jira.plugin.system.customfieldtypes:url`)\n *  `userpicker`: Stores a user using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:userpicker`)\n *  `version`: Stores a version using a picker control (value: `com.atlassian.jira.plugin.system.customfieldtypes:version`)\n\nTo create a field based on a [Forge custom field type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/#jira-custom-field-type--beta-), use the ID of the Forge custom field type as the value. For example, `ari:cloud:ecosystem::extension/e62f20a2-4b61-4dbe-bfb9-9a88b5e3ac84/548c5df1-24aa-4f7c-bbbb-3038d947cb05/static/my-cf-type-key`.",
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Create Custom Field"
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
						"Issue Fields"
					],
					"operation": [
						"Create Custom Field"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/field/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Get Fields Paginated"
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
						"Issue Fields"
					],
					"operation": [
						"Get Fields Paginated"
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
						"Issue Fields"
					],
					"operation": [
						"Get Fields Paginated"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "The type of fields to search.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Get Fields Paginated"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "The IDs of the custom fields to return or, where `query` is specified, filter.",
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
						"Issue Fields"
					],
					"operation": [
						"Get Fields Paginated"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "String used to perform a case-insensitive partial match with field names or descriptions.",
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
						"Issue Fields"
					],
					"operation": [
						"Get Fields Paginated"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "[Order](#ordering) the results by a field:\n\n *  `contextsCount` sorts by the number of contexts related to a field\n *  `lastUsed` sorts by the date when the value of the field last changed\n *  `name` sorts by the field name\n *  `screensCount` sorts by the number of screens related to a field",
			"default": "contextsCount",
			"type": "options",
			"options": [
				{
					"name": "Contexts Count",
					"value": "contextsCount"
				},
				{
					"name": "Contexts Count",
					"value": "-contextsCount"
				},
				{
					"name": "Contexts Count",
					"value": "+contextsCount"
				},
				{
					"name": "Last Used",
					"value": "lastUsed"
				},
				{
					"name": "Last Used",
					"value": "-lastUsed"
				},
				{
					"name": "Last Used",
					"value": "+lastUsed"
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
					"name": "Screens Count",
					"value": "screensCount"
				},
				{
					"name": "Screens Count",
					"value": "-screensCount"
				},
				{
					"name": "Screens Count",
					"value": "+screensCount"
				},
				{
					"name": "Projects Count",
					"value": "projectsCount"
				},
				{
					"name": "Projects Count",
					"value": "-projectsCount"
				},
				{
					"name": "Projects Count",
					"value": "+projectsCount"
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
						"Issue Fields"
					],
					"operation": [
						"Get Fields Paginated"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `key` returns the key for each field\n *  `lastUsed` returns the date when the value of the field last changed\n *  `screensCount` returns the number of screens related to a field\n *  `contextsCount` returns the number of contexts related to a field\n *  `isLocked` returns information about whether the field is [locked](https://confluence.atlassian.com/x/ZSN7Og)\n *  `searcherKey` returns the searcher key for each custom field",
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
						"Issue Fields"
					],
					"operation": [
						"Get Fields Paginated"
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
						"Issue Fields"
					],
					"operation": [
						"Get Fields Paginated"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/field/search/trashed",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Get Trashed Fields Paginated"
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
						"Issue Fields"
					],
					"operation": [
						"Get Trashed Fields Paginated"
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
						"Issue Fields"
					],
					"operation": [
						"Get Trashed Fields Paginated"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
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
						"Issue Fields"
					],
					"operation": [
						"Get Trashed Fields Paginated"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "String used to perform a case-insensitive partial match with field names or descriptions.",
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
						"Issue Fields"
					],
					"operation": [
						"Get Trashed Fields Paginated"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"default": "name",
			"type": "options",
			"options": [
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
					"name": "Trash Date",
					"value": "trashDate"
				},
				{
					"name": "Trash Date",
					"value": "-trashDate"
				},
				{
					"name": "Trash Date",
					"value": "+trashDate"
				},
				{
					"name": "Planned Deletion Date",
					"value": "plannedDeletionDate"
				},
				{
					"name": "Planned Deletion Date",
					"value": "-plannedDeletionDate"
				},
				{
					"name": "Planned Deletion Date",
					"value": "+plannedDeletionDate"
				},
				{
					"name": "Projects Count",
					"value": "projectsCount"
				},
				{
					"name": "Projects Count",
					"value": "-projectsCount"
				},
				{
					"name": "Projects Count",
					"value": "+projectsCount"
				}
			],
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
						"Issue Fields"
					],
					"operation": [
						"Get Trashed Fields Paginated"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "[Order](#ordering) the results by a field:\n\n *  `name` sorts by the field name\n *  `trashDate` sorts by the date the field was moved to the trash\n *  `plannedDeletionDate` sorts by the planned deletion date",
			"default": "",
			"type": "string",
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
						"Issue Fields"
					],
					"operation": [
						"Get Trashed Fields Paginated"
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
						"Issue Fields"
					],
					"operation": [
						"Get Trashed Fields Paginated"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/field/{fieldId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Update Custom Field"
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
						"Issue Fields"
					],
					"operation": [
						"Update Custom Field"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the custom field. The maximum length is 40000 characters.",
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
						"Issue Fields"
					],
					"operation": [
						"Update Custom Field"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the custom field. It doesn't have to be unique. The maximum length is 255 characters.",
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
						"Issue Fields"
					],
					"operation": [
						"Update Custom Field"
					]
				}
			}
		},
		{
			"displayName": "Searcher Key",
			"name": "searcherKey",
			"type": "options",
			"default": "com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher",
			"description": "The searcher that defines the way the field is searched in Jira. It can be set to `null`, otherwise you must specify the valid searcher for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`",
			"options": [
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Cascadingselectsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Daterange",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:daterange"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Datetimerange",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:datetimerange"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Exactnumber",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:exactnumber"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Exacttextsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Grouppickersearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Labelsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Multiselectsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Numberrange",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:numberrange"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Projectsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Textsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:textsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Userpickergroupsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher"
				},
				{
					"name": "Com Atlassian Jira Plugin System Customfieldtypes Versionsearcher",
					"value": "com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher"
				}
			],
			"routing": {
				"send": {
					"property": "searcherKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Update Custom Field"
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
						"Issue Fields"
					],
					"operation": [
						"Update Custom Field"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/field/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Delete Custom Field"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of a custom field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Delete Custom Field"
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
						"Issue Fields"
					],
					"operation": [
						"Delete Custom Field"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/field/{id}/restore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Restore Custom Field"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of a custom field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Restore Custom Field"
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
						"Issue Fields"
					],
					"operation": [
						"Restore Custom Field"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/field/{id}/trash",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Trash Custom Field"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of a custom field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Fields"
					],
					"operation": [
						"Trash Custom Field"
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
						"Issue Fields"
					],
					"operation": [
						"Trash Custom Field"
					]
				}
			}
		},
];
