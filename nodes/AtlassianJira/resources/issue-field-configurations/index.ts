import type { INodeProperties } from 'n8n-workflow';

export const issueFieldConfigurationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					]
				}
			},
			"options": [
				{
					"name": "Get All Field Configurations",
					"value": "Get All Field Configurations",
					"action": "Get all field configurations",
					"description": "Returns a [paginated](#pagination) list of field configurations. The list can be for all field configurations or a subset determined by any combination of these criteria:\n\n *  a list of field configuration item IDs.\n *  whether the field configuration is a default.\n *  whether the field configuration name or description contains a query string.\n\nOnly field configurations used in company-managed (classic) projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/fieldconfiguration"
						}
					}
				},
				{
					"name": "Create Field Configuration",
					"value": "Create Field Configuration",
					"action": "Create field configuration",
					"description": "Creates a field configuration. The field configuration is created with the same field properties as the default configuration, with all the fields being optional.\n\nThis operation can only create configurations for use in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/fieldconfiguration"
						}
					}
				},
				{
					"name": "Delete Field Configuration",
					"value": "Delete Field Configuration",
					"action": "Delete field configuration",
					"description": "Deletes a field configuration.\n\nThis operation can only delete configurations used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/fieldconfiguration/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Field Configuration",
					"value": "Update Field Configuration",
					"action": "Update field configuration",
					"description": "Updates a field configuration. The name and the description provided in the request override the existing values.\n\nThis operation can only update configurations used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/fieldconfiguration/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Field Configuration Items",
					"value": "Get Field Configuration Items",
					"action": "Get field configuration items",
					"description": "Returns a [paginated](#pagination) list of all fields for a configuration.\n\nOnly the fields from configurations used in company-managed (classic) projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/fieldconfiguration/{{$parameter[\"id\"]}}/fields"
						}
					}
				},
				{
					"name": "Update Field Configuration Items",
					"value": "Update Field Configuration Items",
					"action": "Update field configuration items",
					"description": "Updates fields in a field configuration. The properties of the field configuration fields provided override the existing values.\n\nThis operation can only update field configurations used in company-managed (classic) projects.\n\nThe operation can set the renderer for text fields to the default text renderer (`text-renderer`) or wiki style renderer (`wiki-renderer`). However, the renderer cannot be updated for fields using the autocomplete renderer (`autocomplete-renderer`).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/fieldconfiguration/{{$parameter[\"id\"]}}/fields"
						}
					}
				},
				{
					"name": "Get All Field Configuration Schemes",
					"value": "Get All Field Configuration Schemes",
					"action": "Get all field configuration schemes",
					"description": "Returns a [paginated](#pagination) list of field configuration schemes.\n\nOnly field configuration schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/fieldconfigurationscheme"
						}
					}
				},
				{
					"name": "Create Field Configuration Scheme",
					"value": "Create Field Configuration Scheme",
					"action": "Create field configuration scheme",
					"description": "Creates a field configuration scheme.\n\nThis operation can only create field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/fieldconfigurationscheme"
						}
					}
				},
				{
					"name": "Get Field Configuration Scheme Mappings",
					"value": "Get Field Configuration Scheme Mappings",
					"action": "Get field configuration issue type items",
					"description": "Returns a [paginated](#pagination) list of field configuration issue type items.\n\nOnly items used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/fieldconfigurationscheme/mapping"
						}
					}
				},
				{
					"name": "Get Field Configuration Scheme Project Mapping",
					"value": "Get Field Configuration Scheme Project Mapping",
					"action": "Get field configuration schemes for projects",
					"description": "Returns a [paginated](#pagination) list of field configuration schemes and, for each scheme, a list of the projects that use it.\n\nThe list is sorted by field configuration scheme ID. The first item contains the list of project IDs assigned to the default field configuration scheme.\n\nOnly field configuration schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/fieldconfigurationscheme/project"
						}
					}
				},
				{
					"name": "Assign Field Configuration Scheme To Project",
					"value": "Assign Field Configuration Scheme To Project",
					"action": "Assign field configuration scheme to project",
					"description": "Assigns a field configuration scheme to a project. If the field configuration scheme ID is `null`, the operation assigns the default field configuration scheme.\n\nField configuration schemes can only be assigned to classic projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/fieldconfigurationscheme/project"
						}
					}
				},
				{
					"name": "Delete Field Configuration Scheme",
					"value": "Delete Field Configuration Scheme",
					"action": "Delete field configuration scheme",
					"description": "Deletes a field configuration scheme.\n\nThis operation can only delete field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/fieldconfigurationscheme/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Field Configuration Scheme",
					"value": "Update Field Configuration Scheme",
					"action": "Update field configuration scheme",
					"description": "Updates a field configuration scheme.\n\nThis operation can only update field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/fieldconfigurationscheme/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Set Field Configuration Scheme Mapping",
					"value": "Set Field Configuration Scheme Mapping",
					"action": "Assign issue types to field configurations",
					"description": "Assigns issue types to field configurations on field configuration scheme.\n\nThis operation can only modify field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/fieldconfigurationscheme/{{$parameter[\"id\"]}}/mapping"
						}
					}
				},
				{
					"name": "Remove Issue Types From Global Field Configuration Scheme",
					"value": "Remove Issue Types From Global Field Configuration Scheme",
					"action": "Remove issue types from field configuration scheme",
					"description": "Removes issue types from the field configuration scheme.\n\nThis operation can only modify field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/fieldconfigurationscheme/{{$parameter[\"id\"]}}/mapping/delete"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/fieldconfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Get All Field Configurations"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get All Field Configurations"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get All Field Configurations"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "The list of field configuration IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get All Field Configurations"
					]
				}
			}
		},
		{
			"displayName": "Is Default",
			"name": "isDefault",
			"description": "If *true* returns default field configurations only.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "isDefault",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Get All Field Configurations"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "The query string used to match against field configuration names and descriptions.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get All Field Configurations"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get All Field Configurations"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/fieldconfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Create Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the field configuration.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Create Field Configuration"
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
			"description": "The name of the field configuration. Must be unique.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Create Field Configuration"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Create Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/fieldconfiguration/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Delete Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the field configuration.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Delete Field Configuration"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Delete Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/fieldconfiguration/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the field configuration.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the field configuration.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration"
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
			"description": "The name of the field configuration. Must be unique.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/fieldconfiguration/{id}/fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Items"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the field configuration.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Items"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Items"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Items"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Items"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/fieldconfiguration/{id}/fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration Items"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the field configuration.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration Items"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Field Configuration Items",
			"name": "fieldConfigurationItems",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Details of fields in a field configuration.",
			"routing": {
				"send": {
					"property": "fieldConfigurationItems",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration Items"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration Items"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/fieldconfigurationscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Get All Field Configuration Schemes"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get All Field Configuration Schemes"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get All Field Configuration Schemes"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "The list of field configuration scheme IDs. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get All Field Configuration Schemes"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get All Field Configuration Schemes"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/fieldconfigurationscheme",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Create Field Configuration Scheme"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the field configuration scheme.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Create Field Configuration Scheme"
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
			"description": "The name of the field configuration scheme. The name must be unique.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Create Field Configuration Scheme"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Create Field Configuration Scheme"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/fieldconfigurationscheme/mapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Scheme Mappings"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Scheme Mappings"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Scheme Mappings"
					]
				}
			}
		},
		{
			"displayName": "Field Configuration Scheme ID",
			"name": "fieldConfigurationSchemeId",
			"description": "The list of field configuration scheme IDs. To include multiple field configuration schemes separate IDs with ampersand: `fieldConfigurationSchemeId=10000&fieldConfigurationSchemeId=10001`.",
			"default": "[\n  10020\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "fieldConfigurationSchemeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Scheme Mappings"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Scheme Mappings"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/fieldconfigurationscheme/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Scheme Project Mapping"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Scheme Project Mapping"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Scheme Project Mapping"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The list of project IDs. To include multiple projects, separate IDs with ampersand: `projectId=10000&projectId=10001`.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Scheme Project Mapping"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Get Field Configuration Scheme Project Mapping"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/fieldconfigurationscheme/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Assign Field Configuration Scheme To Project"
					]
				}
			}
		},
		{
			"displayName": "Field Configuration Scheme ID",
			"name": "fieldConfigurationSchemeId",
			"type": "string",
			"default": "",
			"description": "The ID of the field configuration scheme. If the field configuration scheme ID is `null`, the operation assigns the default field configuration scheme.",
			"routing": {
				"send": {
					"property": "fieldConfigurationSchemeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Assign Field Configuration Scheme To Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Project ID",
			"name": "projectId",
			"type": "string",
			"default": "",
			"description": "The ID of the project.",
			"routing": {
				"send": {
					"property": "projectId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Assign Field Configuration Scheme To Project"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Assign Field Configuration Scheme To Project"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/fieldconfigurationscheme/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Delete Field Configuration Scheme"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the field configuration scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Delete Field Configuration Scheme"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Delete Field Configuration Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/fieldconfigurationscheme/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration Scheme"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the field configuration scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration Scheme"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the field configuration scheme.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration Scheme"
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
			"description": "The name of the field configuration scheme. The name must be unique.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration Scheme"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Update Field Configuration Scheme"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/fieldconfigurationscheme/{id}/mapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Set Field Configuration Scheme Mapping"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the field configuration scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Set Field Configuration Scheme Mapping"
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
			"description": "Field configuration to issue type mappings.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Set Field Configuration Scheme Mapping"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Set Field Configuration Scheme Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/fieldconfigurationscheme/{id}/mapping/delete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Remove Issue Types From Global Field Configuration Scheme"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the field configuration scheme.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Field Configurations"
					],
					"operation": [
						"Remove Issue Types From Global Field Configuration Scheme"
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
			"description": "The list of issue type IDs. Must contain unique values not longer than 255 characters and not be empty. Maximum of 100 IDs.",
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
						"Issue Field Configurations"
					],
					"operation": [
						"Remove Issue Types From Global Field Configuration Scheme"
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
						"Issue Field Configurations"
					],
					"operation": [
						"Remove Issue Types From Global Field Configuration Scheme"
					]
				}
			}
		},
];
