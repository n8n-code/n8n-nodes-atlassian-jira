import type { INodeProperties } from 'n8n-workflow';

export const issueTypePropertiesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					]
				}
			},
			"options": [
				{
					"name": "Get Issue Type Property Keys",
					"value": "Get Issue Type Property Keys",
					"action": "Get issue type property keys",
					"description": "Returns all the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties) keys of the issue type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) to get the property keys of any issue type.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) to get the property keys of any issue types associated with the projects the user has permission to browse.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetype/{{$parameter[\"issueTypeId\"]}}/properties"
						}
					}
				},
				{
					"name": "Delete Issue Type Property",
					"value": "Delete Issue Type Property",
					"action": "Delete issue type property",
					"description": "Deletes the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/issuetype/{{$parameter[\"issueTypeId\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Get Issue Type Property",
					"value": "Get Issue Type Property",
					"action": "Get issue type property",
					"description": "Returns the key and value of the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) to get the details of any issue type.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) to get the details of any issue types associated with the projects the user has permission to browse.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/issuetype/{{$parameter[\"issueTypeId\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Set Issue Type Property",
					"value": "Set Issue Type Property",
					"action": "Set issue type property",
					"description": "Creates or updates the value of the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties). Use this resource to store and update data against an issue type.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/issuetype/{{$parameter[\"issueTypeId\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/issuetype/{issueTypeId}/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					],
					"operation": [
						"Get Issue Type Property Keys"
					]
				}
			}
		},
		{
			"displayName": "Issue Type ID",
			"name": "issueTypeId",
			"required": true,
			"description": "The ID of the issue type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					],
					"operation": [
						"Get Issue Type Property Keys"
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
						"Issue Type Properties"
					],
					"operation": [
						"Get Issue Type Property Keys"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/issuetype/{issueTypeId}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					],
					"operation": [
						"Delete Issue Type Property"
					]
				}
			}
		},
		{
			"displayName": "Issue Type ID",
			"name": "issueTypeId",
			"required": true,
			"description": "The ID of the issue type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					],
					"operation": [
						"Delete Issue Type Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the property. Use [Get issue type property keys](#api-rest-api-3-issuetype-issueTypeId-properties-get) to get a list of all issue type property keys.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					],
					"operation": [
						"Delete Issue Type Property"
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
						"Issue Type Properties"
					],
					"operation": [
						"Delete Issue Type Property"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/issuetype/{issueTypeId}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					],
					"operation": [
						"Get Issue Type Property"
					]
				}
			}
		},
		{
			"displayName": "Issue Type ID",
			"name": "issueTypeId",
			"required": true,
			"description": "The ID of the issue type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					],
					"operation": [
						"Get Issue Type Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the property. Use [Get issue type property keys](#api-rest-api-3-issuetype-issueTypeId-properties-get) to get a list of all issue type property keys.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					],
					"operation": [
						"Get Issue Type Property"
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
						"Issue Type Properties"
					],
					"operation": [
						"Get Issue Type Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issuetype/{issueTypeId}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					],
					"operation": [
						"Set Issue Type Property"
					]
				}
			}
		},
		{
			"displayName": "Issue Type ID",
			"name": "issueTypeId",
			"required": true,
			"description": "The ID of the issue type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					],
					"operation": [
						"Set Issue Type Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the issue type property. The maximum length is 255 characters.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					],
					"operation": [
						"Set Issue Type Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/issuetype/{issueTypeId}/properties/{propertyKey}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Type Properties"
					],
					"operation": [
						"Set Issue Type Property"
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
						"Issue Type Properties"
					],
					"operation": [
						"Set Issue Type Property"
					]
				}
			}
		},
];
