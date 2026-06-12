import type { INodeProperties } from 'n8n-workflow';

export const issueCommentPropertiesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Comment Properties"
					]
				}
			},
			"options": [
				{
					"name": "Get Comment Property Keys",
					"value": "Get Comment Property Keys",
					"action": "Get comment property keys",
					"description": "Returns the keys of all the properties of a comment.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/comment/{{$parameter[\"commentId\"]}}/properties"
						}
					}
				},
				{
					"name": "Delete Comment Property",
					"value": "Delete Comment Property",
					"action": "Delete comment property",
					"description": "Deletes a comment property.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Edit All Comments* [project permission](https://confluence.atlassian.com/x/yodKLg) to delete a property from any comment.\n *  *Edit Own Comments* [project permission](https://confluence.atlassian.com/x/yodKLg) to delete a property from a comment created by the user.\n\nAlso, when the visibility of a comment is restricted to a role or group the user must be a member of that role or group.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/comment/{{$parameter[\"commentId\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Get Comment Property",
					"value": "Get Comment Property",
					"action": "Get comment property",
					"description": "Returns the value of a comment property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/comment/{{$parameter[\"commentId\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Set Comment Property",
					"value": "Set Comment Property",
					"action": "Set comment property",
					"description": "Creates or updates the value of a property for a comment. Use this resource to store custom data against a comment.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Edit All Comments* [project permission](https://confluence.atlassian.com/x/yodKLg) to create or update the value of a property on any comment.\n *  *Edit Own Comments* [project permission](https://confluence.atlassian.com/x/yodKLg) to create or update the value of a property on a comment created by the user.\n\nAlso, when the visibility of a comment is restricted to a role or group the user must be a member of that role or group.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/comment/{{$parameter[\"commentId\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/comment/{commentId}/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Comment Properties"
					],
					"operation": [
						"Get Comment Property Keys"
					]
				}
			}
		},
		{
			"displayName": "Comment ID",
			"name": "commentId",
			"required": true,
			"description": "The ID of the comment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Comment Properties"
					],
					"operation": [
						"Get Comment Property Keys"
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
						"Issue Comment Properties"
					],
					"operation": [
						"Get Comment Property Keys"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/comment/{commentId}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Comment Properties"
					],
					"operation": [
						"Delete Comment Property"
					]
				}
			}
		},
		{
			"displayName": "Comment ID",
			"name": "commentId",
			"required": true,
			"description": "The ID of the comment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Comment Properties"
					],
					"operation": [
						"Delete Comment Property"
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
						"Issue Comment Properties"
					],
					"operation": [
						"Delete Comment Property"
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
						"Issue Comment Properties"
					],
					"operation": [
						"Delete Comment Property"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/comment/{commentId}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Comment Properties"
					],
					"operation": [
						"Get Comment Property"
					]
				}
			}
		},
		{
			"displayName": "Comment ID",
			"name": "commentId",
			"required": true,
			"description": "The ID of the comment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Comment Properties"
					],
					"operation": [
						"Get Comment Property"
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
						"Issue Comment Properties"
					],
					"operation": [
						"Get Comment Property"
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
						"Issue Comment Properties"
					],
					"operation": [
						"Get Comment Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/comment/{commentId}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Comment Properties"
					],
					"operation": [
						"Set Comment Property"
					]
				}
			}
		},
		{
			"displayName": "Comment ID",
			"name": "commentId",
			"required": true,
			"description": "The ID of the comment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Comment Properties"
					],
					"operation": [
						"Set Comment Property"
					]
				}
			}
		},
		{
			"displayName": "Property Key",
			"name": "propertyKey",
			"required": true,
			"description": "The key of the property. The maximum length is 255 characters.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Comment Properties"
					],
					"operation": [
						"Set Comment Property"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/comment/{commentId}/properties/{propertyKey}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Issue Comment Properties"
					],
					"operation": [
						"Set Comment Property"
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
						"Issue Comment Properties"
					],
					"operation": [
						"Set Comment Property"
					]
				}
			}
		},
];
