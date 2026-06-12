import type { INodeProperties } from 'n8n-workflow';

export const projectPropertiesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					]
				}
			},
			"options": [
				{
					"name": "Get Project Property Keys",
					"value": "Get Project Property Keys",
					"action": "Get project property keys",
					"description": "Returns all [project property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties) keys for the project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/properties"
						}
					}
				},
				{
					"name": "Delete Project Property",
					"value": "Delete Project Property",
					"action": "Delete project property",
					"description": "Deletes the [property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties) from a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the property.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Get Project Property",
					"value": "Get Project Property",
					"action": "Get project property",
					"description": "Returns the value of a [project property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the property.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Set Project Property",
					"value": "Set Project Property",
					"action": "Set project property",
					"description": "Sets the value of the [project property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties). You can use project properties to store custom data against the project.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project in which the property is created.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/project/{projectIdOrKey}/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					],
					"operation": [
						"Get Project Property Keys"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					],
					"operation": [
						"Get Project Property Keys"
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
						"Project Properties"
					],
					"operation": [
						"Get Project Property Keys"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/project/{projectIdOrKey}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					],
					"operation": [
						"Delete Project Property"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					],
					"operation": [
						"Delete Project Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The project property key. Use [Get project property keys](#api-rest-api-3-project-projectIdOrKey-properties-get) to get a list of all project property keys.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					],
					"operation": [
						"Delete Project Property"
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
						"Project Properties"
					],
					"operation": [
						"Delete Project Property"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/{projectIdOrKey}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					],
					"operation": [
						"Get Project Property"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					],
					"operation": [
						"Get Project Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The project property key. Use [Get project property keys](#api-rest-api-3-project-projectIdOrKey-properties-get) to get a list of all project property keys.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					],
					"operation": [
						"Get Project Property"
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
						"Project Properties"
					],
					"operation": [
						"Get Project Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/project/{projectIdOrKey}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					],
					"operation": [
						"Set Project Property"
					]
				}
			}
		},
		{
			"displayName": "Project ID Or Key",
			"name": "projectIdOrKey",
			"required": true,
			"description": "The project ID or project key (case sensitive).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					],
					"operation": [
						"Set Project Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the project property. The maximum length is 255 characters.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					],
					"operation": [
						"Set Project Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/project/{projectIdOrKey}/properties/{propertyKey}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Properties"
					],
					"operation": [
						"Set Project Property"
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
						"Project Properties"
					],
					"operation": [
						"Set Project Property"
					]
				}
			}
		},
];
