import type { INodeProperties } from 'n8n-workflow';

export const appPropertiesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"App Properties"
					]
				}
			},
			"options": [
				{
					"name": "Addon Properties Resource Get Addon Properties Get",
					"value": "Addon Properties Resource Get Addon Properties Get",
					"action": "Get app properties",
					"description": "Gets all the properties of an app.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.\nAdditionally, Forge apps published on the Marketplace can access properties of Connect apps they were [migrated from](https://developer.atlassian.com/platform/forge/build-a-connect-on-forge-app/).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/atlassian-connect/1/addons/{{$parameter[\"addonKey\"]}}/properties"
						}
					}
				},
				{
					"name": "Addon Properties Resource Delete Addon Property Delete",
					"value": "Addon Properties Resource Delete Addon Property Delete",
					"action": "Delete app property",
					"description": "Deletes an app's property.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/atlassian-connect/1/addons/{{$parameter[\"addonKey\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Addon Properties Resource Get Addon Property Get",
					"value": "Addon Properties Resource Get Addon Property Get",
					"action": "Get app property",
					"description": "Returns the key and value of an app's property.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.\nAdditionally, Forge apps published on the Marketplace can access properties of Connect apps they were [migrated from](https://developer.atlassian.com/platform/forge/build-a-connect-on-forge-app/).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/atlassian-connect/1/addons/{{$parameter[\"addonKey\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				},
				{
					"name": "Addon Properties Resource Put Addon Property Put",
					"value": "Addon Properties Resource Put Addon Property Put",
					"action": "Set app property",
					"description": "Sets the value of an app's property. Use this resource to store custom data for your app.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/atlassian-connect/1/addons/{{$parameter[\"addonKey\"]}}/properties/{{$parameter[\"propertyKey\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/atlassian-connect/1/addons/{addonKey}/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Get Addon Properties Get"
					]
				}
			}
		},
		{
			"displayName": "Addon Key",
			"name": "addonKey",
			"required": true,
			"description": "The key of the app, as defined in its descriptor.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Get Addon Properties Get"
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
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Get Addon Properties Get"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/atlassian-connect/1/addons/{addonKey}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Delete Addon Property Delete"
					]
				}
			}
		},
		{
			"displayName": "Addon Key",
			"name": "addonKey",
			"required": true,
			"description": "The key of the app, as defined in its descriptor.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Delete Addon Property Delete"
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
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Delete Addon Property Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/atlassian-connect/1/addons/{addonKey}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Get Addon Property Get"
					]
				}
			}
		},
		{
			"displayName": "Addon Key",
			"name": "addonKey",
			"required": true,
			"description": "The key of the app, as defined in its descriptor.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Get Addon Property Get"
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
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Get Addon Property Get"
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
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Get Addon Property Get"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/atlassian-connect/1/addons/{addonKey}/properties/{propertyKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Put Addon Property Put"
					]
				}
			}
		},
		{
			"displayName": "Addon Key",
			"name": "addonKey",
			"required": true,
			"description": "The key of the app, as defined in its descriptor.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Put Addon Property Put"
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
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Put Addon Property Put"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/atlassian-connect/1/addons/{addonKey}/properties/{propertyKey}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"App Properties"
					],
					"operation": [
						"Addon Properties Resource Put Addon Property Put"
					]
				}
			}
		},
];
