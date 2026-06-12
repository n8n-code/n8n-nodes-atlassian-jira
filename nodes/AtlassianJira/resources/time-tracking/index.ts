import type { INodeProperties } from 'n8n-workflow';

export const timeTrackingDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Time Tracking"
					]
				}
			},
			"options": [
				{
					"name": "Get Selected Time Tracking Implementation",
					"value": "Get Selected Time Tracking Implementation",
					"action": "Get selected time tracking provider",
					"description": "Returns the time tracking provider that is currently selected. Note that if time tracking is disabled, then a successful but empty response is returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/configuration/timetracking"
						}
					}
				},
				{
					"name": "Select Time Tracking Implementation",
					"value": "Select Time Tracking Implementation",
					"action": "Select time tracking provider",
					"description": "Selects a time tracking provider.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/configuration/timetracking"
						}
					}
				},
				{
					"name": "Get Available Time Tracking Implementations",
					"value": "Get Available Time Tracking Implementations",
					"action": "Get all time tracking providers",
					"description": "Returns all time tracking providers. By default, Jira only has one time tracking provider: *JIRA provided time tracking*. However, you can install other time tracking providers via apps from the Atlassian Marketplace. For more information on time tracking providers, see the documentation for the [ Time Tracking Provider](https://developer.atlassian.com/cloud/jira/platform/modules/time-tracking-provider/) module.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/configuration/timetracking/list"
						}
					}
				},
				{
					"name": "Get Shared Time Tracking Configuration",
					"value": "Get Shared Time Tracking Configuration",
					"action": "Get time tracking settings",
					"description": "Returns the time tracking settings. This includes settings such as the time format, default time unit, and others. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/configuration/timetracking/options"
						}
					}
				},
				{
					"name": "Set Shared Time Tracking Configuration",
					"value": "Set Shared Time Tracking Configuration",
					"action": "Set time tracking settings",
					"description": "Sets the time tracking settings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/configuration/timetracking/options"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/configuration/timetracking",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Time Tracking"
					],
					"operation": [
						"Get Selected Time Tracking Implementation"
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
						"Time Tracking"
					],
					"operation": [
						"Get Selected Time Tracking Implementation"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/configuration/timetracking",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Time Tracking"
					],
					"operation": [
						"Select Time Tracking Implementation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "",
			"description": "The key for the time tracking provider. For example, *JIRA*.",
			"routing": {
				"send": {
					"property": "key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Time Tracking"
					],
					"operation": [
						"Select Time Tracking Implementation"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the time tracking provider. For example, *JIRA provided time tracking*.",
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
						"Time Tracking"
					],
					"operation": [
						"Select Time Tracking Implementation"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "The URL of the configuration page for the time tracking provider app. For example, */example/config/url*. This property is only returned if the `adminPageKey` property is set in the module descriptor of the time tracking provider app.",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Time Tracking"
					],
					"operation": [
						"Select Time Tracking Implementation"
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
						"Time Tracking"
					],
					"operation": [
						"Select Time Tracking Implementation"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/configuration/timetracking/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Time Tracking"
					],
					"operation": [
						"Get Available Time Tracking Implementations"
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
						"Time Tracking"
					],
					"operation": [
						"Get Available Time Tracking Implementations"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/configuration/timetracking/options",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Time Tracking"
					],
					"operation": [
						"Get Shared Time Tracking Configuration"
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
						"Time Tracking"
					],
					"operation": [
						"Get Shared Time Tracking Configuration"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/configuration/timetracking/options",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Time Tracking"
					],
					"operation": [
						"Set Shared Time Tracking Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Default Unit",
			"name": "defaultUnit",
			"type": "options",
			"default": "minute",
			"description": "The default unit of time applied to logged time.",
			"options": [
				{
					"name": "Minute",
					"value": "minute"
				},
				{
					"name": "Hour",
					"value": "hour"
				},
				{
					"name": "Day",
					"value": "day"
				},
				{
					"name": "Week",
					"value": "week"
				}
			],
			"routing": {
				"send": {
					"property": "defaultUnit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Time Tracking"
					],
					"operation": [
						"Set Shared Time Tracking Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Time Format",
			"name": "timeFormat",
			"type": "options",
			"default": "pretty",
			"description": "The format that will appear on an issue's *Time Spent* field.",
			"options": [
				{
					"name": "Pretty",
					"value": "pretty"
				},
				{
					"name": "Days",
					"value": "days"
				},
				{
					"name": "Hours",
					"value": "hours"
				}
			],
			"routing": {
				"send": {
					"property": "timeFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Time Tracking"
					],
					"operation": [
						"Set Shared Time Tracking Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Working Days Per Week",
			"name": "workingDaysPerWeek",
			"type": "number",
			"default": 0,
			"description": "The number of days in a working week.",
			"routing": {
				"send": {
					"property": "workingDaysPerWeek",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Time Tracking"
					],
					"operation": [
						"Set Shared Time Tracking Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Working Hours Per Day",
			"name": "workingHoursPerDay",
			"type": "number",
			"default": 0,
			"description": "The number of hours in a working day.",
			"routing": {
				"send": {
					"property": "workingHoursPerDay",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Time Tracking"
					],
					"operation": [
						"Set Shared Time Tracking Configuration"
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
						"Time Tracking"
					],
					"operation": [
						"Set Shared Time Tracking Configuration"
					]
				}
			}
		},
];
