import type { INodeProperties } from 'n8n-workflow';

export const projectTypesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Project Types"
					]
				}
			},
			"options": [
				{
					"name": "Get All Project Types",
					"value": "Get All Project Types",
					"action": "Get all project types",
					"description": "Returns all [project types](https://confluence.atlassian.com/x/Var1Nw), whether or not the instance has a valid license for each type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/type"
						}
					}
				},
				{
					"name": "Get All Accessible Project Types",
					"value": "Get All Accessible Project Types",
					"action": "Get licensed project types",
					"description": "Returns all [project types](https://confluence.atlassian.com/x/Var1Nw) with a valid license.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/type/accessible"
						}
					}
				},
				{
					"name": "Get Project Type By Key",
					"value": "Get Project Type By Key",
					"action": "Get project type by key",
					"description": "Returns a [project type](https://confluence.atlassian.com/x/Var1Nw).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/type/{{$parameter[\"projectTypeKey\"]}}"
						}
					}
				},
				{
					"name": "Get Accessible Project Type By Key",
					"value": "Get Accessible Project Type By Key",
					"action": "Get accessible project type by key",
					"description": "Returns a [project type](https://confluence.atlassian.com/x/Var1Nw) if it is accessible to the user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/type/{{$parameter[\"projectTypeKey\"]}}/accessible"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/project/type",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Types"
					],
					"operation": [
						"Get All Project Types"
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
						"Project Types"
					],
					"operation": [
						"Get All Project Types"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/type/accessible",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Types"
					],
					"operation": [
						"Get All Accessible Project Types"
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
						"Project Types"
					],
					"operation": [
						"Get All Accessible Project Types"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/type/{projectTypeKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Types"
					],
					"operation": [
						"Get Project Type By Key"
					]
				}
			}
		},
		{
			"displayName": "Project Type Key",
			"name": "projectTypeKey",
			"required": true,
			"description": "The key of the project type.",
			"default": "software",
			"type": "options",
			"options": [
				{
					"name": "Software",
					"value": "software"
				},
				{
					"name": "Service Desk",
					"value": "service_desk"
				},
				{
					"name": "Business",
					"value": "business"
				},
				{
					"name": "Product Discovery",
					"value": "product_discovery"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Project Types"
					],
					"operation": [
						"Get Project Type By Key"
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
						"Project Types"
					],
					"operation": [
						"Get Project Type By Key"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/type/{projectTypeKey}/accessible",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Types"
					],
					"operation": [
						"Get Accessible Project Type By Key"
					]
				}
			}
		},
		{
			"displayName": "Project Type Key",
			"name": "projectTypeKey",
			"required": true,
			"description": "The key of the project type.",
			"default": "software",
			"type": "options",
			"options": [
				{
					"name": "Software",
					"value": "software"
				},
				{
					"name": "Service Desk",
					"value": "service_desk"
				},
				{
					"name": "Business",
					"value": "business"
				},
				{
					"name": "Product Discovery",
					"value": "product_discovery"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Project Types"
					],
					"operation": [
						"Get Accessible Project Type By Key"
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
						"Project Types"
					],
					"operation": [
						"Get Accessible Project Type By Key"
					]
				}
			}
		},
];
