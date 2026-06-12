import type { INodeProperties } from 'n8n-workflow';

export const issueWorklogPropertiesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					]
				}
			},
			"options": [
				{
					"name": "Get Worklog Property Keys",
					"value": "Get Worklog Property Keys",
					"action": "Get worklog property keys",
					"description": "Returns the keys of all properties for a worklog.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/worklog/{{$parameter[\"worklogId\"]}}/properties"
						}
					}
				},
				{
					"name": "Delete Worklog Property",
					"value": "Delete Worklog Property",
					"action": "Delete worklog property",
					"description": "Deletes a worklog property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/worklog/{{$parameter[\"worklogId\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Get Worklog Property",
					"value": "Get Worklog Property",
					"action": "Get worklog property",
					"description": "Returns the value of a worklog property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/worklog/{{$parameter[\"worklogId\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Set Worklog Property",
					"value": "Set Worklog Property",
					"action": "Set worklog property",
					"description": "Sets the value of a worklog property. Use this operation to store custom data against the worklog.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Edit all worklogs*[ project permission](https://confluence.atlassian.com/x/yodKLg) to update any worklog or *Edit own worklogs* to update worklogs created by the user.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issue/{{$parameter[\"issueIdOrKey\"]}}/worklog/{{$parameter[\"worklogId\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/issue/{issueIdOrKey}/worklog/{worklogId}/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					],
					"operation": [
						"Get Worklog Property Keys"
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
						"Issue Worklog Properties"
					],
					"operation": [
						"Get Worklog Property Keys"
					]
				}
			}
		},
		{
			"displayName": "Worklog ID",
			"name": "worklogId",
			"required": true,
			"description": "The ID of the worklog.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					],
					"operation": [
						"Get Worklog Property Keys"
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
						"Issue Worklog Properties"
					],
					"operation": [
						"Get Worklog Property Keys"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/issue/{issueIdOrKey}/worklog/{worklogId}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					],
					"operation": [
						"Delete Worklog Property"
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
						"Issue Worklog Properties"
					],
					"operation": [
						"Delete Worklog Property"
					]
				}
			}
		},
		{
			"displayName": "Worklog ID",
			"name": "worklogId",
			"required": true,
			"description": "The ID of the worklog.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					],
					"operation": [
						"Delete Worklog Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the property.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					],
					"operation": [
						"Delete Worklog Property"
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
						"Issue Worklog Properties"
					],
					"operation": [
						"Delete Worklog Property"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issue/{issueIdOrKey}/worklog/{worklogId}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					],
					"operation": [
						"Get Worklog Property"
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
						"Issue Worklog Properties"
					],
					"operation": [
						"Get Worklog Property"
					]
				}
			}
		},
		{
			"displayName": "Worklog ID",
			"name": "worklogId",
			"required": true,
			"description": "The ID of the worklog.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					],
					"operation": [
						"Get Worklog Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the property.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					],
					"operation": [
						"Get Worklog Property"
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
						"Issue Worklog Properties"
					],
					"operation": [
						"Get Worklog Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issue/{issueIdOrKey}/worklog/{worklogId}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					],
					"operation": [
						"Set Worklog Property"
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
						"Issue Worklog Properties"
					],
					"operation": [
						"Set Worklog Property"
					]
				}
			}
		},
		{
			"displayName": "Worklog ID",
			"name": "worklogId",
			"required": true,
			"description": "The ID of the worklog.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					],
					"operation": [
						"Set Worklog Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the issue property. The maximum length is 255 characters.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					],
					"operation": [
						"Set Worklog Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issue/{issueIdOrKey}/worklog/{worklogId}/properties/{propertyKey}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Worklog Properties"
					],
					"operation": [
						"Set Worklog Property"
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
						"Issue Worklog Properties"
					],
					"operation": [
						"Set Worklog Property"
					]
				}
			}
		},
];
