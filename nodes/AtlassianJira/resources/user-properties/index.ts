import type { INodeProperties } from 'n8n-workflow';

export const userPropertiesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					]
				}
			},
			"options": [
				{
					"name": "Get User Property Keys",
					"value": "Get User Property Keys",
					"action": "Get user property keys",
					"description": "Returns the keys of all properties for a user.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to access the property keys on any user.\n *  Access to Jira, to access the calling user's property keys.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/user/properties"
						}
					}
				},
				{
					"name": "Delete User Property",
					"value": "Delete User Property",
					"action": "Delete user property",
					"description": "Deletes a property from a user.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to delete a property from any user.\n *  Access to Jira, to delete a property from the calling user's record.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/user/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Get User Property",
					"value": "Get User Property",
					"action": "Get user property",
					"description": "Returns the value of a user's property. If no property key is provided [Get user property keys](#api-rest-api-3-user-properties-get) is called.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to get a property from any user.\n *  Access to Jira, to get a property from the calling user's record.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/user/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Set User Property",
					"value": "Set User Property",
					"action": "Set user property",
					"description": "Sets the value of a user's property. Use this resource to store custom data against a user.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to set a property on any user.\n *  Access to Jira, to set a property on the calling user's record.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/user/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/user/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Get User Property Keys"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"description": "The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
			"default": "5b10ac8d82e05b22cc7d4ef5",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "accountId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Get User Property Keys"
					]
				}
			}
		},
		{
			"displayName": "User Key",
			"name": "userKey",
			"description": "This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "userKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Get User Property Keys"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"description": "This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "username",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Get User Property Keys"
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
						"User Properties"
					],
					"operation": [
						"Get User Property Keys"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/user/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Delete User Property"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"description": "The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
			"default": "5b10ac8d82e05b22cc7d4ef5",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "accountId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Delete User Property"
					]
				}
			}
		},
		{
			"displayName": "User Key",
			"name": "userKey",
			"description": "This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "userKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Delete User Property"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"description": "This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "username",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Delete User Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the user's property.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Delete User Property"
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
						"User Properties"
					],
					"operation": [
						"Delete User Property"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/user/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Get User Property"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"description": "The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
			"default": "5b10ac8d82e05b22cc7d4ef5",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "accountId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Get User Property"
					]
				}
			}
		},
		{
			"displayName": "User Key",
			"name": "userKey",
			"description": "This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "userKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Get User Property"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"description": "This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "username",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Get User Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the user's property.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Get User Property"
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
						"User Properties"
					],
					"operation": [
						"Get User Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/user/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Set User Property"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"description": "The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
			"default": "5b10ac8d82e05b22cc7d4ef5",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "accountId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Set User Property"
					]
				}
			}
		},
		{
			"displayName": "User Key",
			"name": "userKey",
			"description": "This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "userKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Set User Property"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"description": "This parameter is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "username",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Set User Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the user's property. The maximum length is 255 characters.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Set User Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/user/properties/{propertyKey}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User Properties"
					],
					"operation": [
						"Set User Property"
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
						"User Properties"
					],
					"operation": [
						"Set User Property"
					]
				}
			}
		},
];
