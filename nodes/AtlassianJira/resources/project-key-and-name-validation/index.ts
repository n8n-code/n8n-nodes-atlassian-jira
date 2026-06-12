import type { INodeProperties } from 'n8n-workflow';

export const projectKeyAndNameValidationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Project Key And Name Validation"
					]
				}
			},
			"options": [
				{
					"name": "Validate Project Key",
					"value": "Validate Project Key",
					"action": "Validate project key",
					"description": "Validates a project key by confirming the key is a valid string and not in use.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/projectvalidate/key"
						}
					}
				},
				{
					"name": "Get Valid Project Key",
					"value": "Get Valid Project Key",
					"action": "Get valid project key",
					"description": "Validates a project key and, if the key is invalid or in use, generates a valid random string for the project key.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/projectvalidate/validProjectKey"
						}
					}
				},
				{
					"name": "Get Valid Project Name",
					"value": "Get Valid Project Name",
					"action": "Get valid project name",
					"description": "Checks that a project name isn't in use. If the name isn't in use, the passed string is returned. If the name is in use, this operation attempts to generate a valid project name based on the one supplied, usually by adding a sequence number. If a valid project name cannot be generated, a 404 response is returned.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/projectvalidate/validProjectName"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/projectvalidate/key",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Key And Name Validation"
					],
					"operation": [
						"Validate Project Key"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"description": "The project key.",
			"default": "HSP",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Key And Name Validation"
					],
					"operation": [
						"Validate Project Key"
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
						"Project Key And Name Validation"
					],
					"operation": [
						"Validate Project Key"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/projectvalidate/validProjectKey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Key And Name Validation"
					],
					"operation": [
						"Get Valid Project Key"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"description": "The project key.",
			"default": "HSP",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Key And Name Validation"
					],
					"operation": [
						"Get Valid Project Key"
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
						"Project Key And Name Validation"
					],
					"operation": [
						"Get Valid Project Key"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/projectvalidate/validProjectName",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project Key And Name Validation"
					],
					"operation": [
						"Get Valid Project Name"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The project name.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project Key And Name Validation"
					],
					"operation": [
						"Get Valid Project Name"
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
						"Project Key And Name Validation"
					],
					"operation": [
						"Get Valid Project Name"
					]
				}
			}
		},
];
