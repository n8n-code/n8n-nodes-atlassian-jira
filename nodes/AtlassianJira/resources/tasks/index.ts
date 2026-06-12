import type { INodeProperties } from 'n8n-workflow';

export const tasksDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					]
				}
			},
			"options": [
				{
					"name": "Get Task",
					"value": "Get Task",
					"action": "Get task",
					"description": "Returns the status of a [long-running asynchronous task](#async).\n\nWhen a task has finished, this operation returns the JSON blob applicable to the task. See the documentation of the operation that created the task for details. Task details are not permanently retained. As of September 2019, details are retained for 14 days although this period may change without notice.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  Creator of the task.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/task/{{$parameter[\"taskId\"]}}"
						}
					}
				},
				{
					"name": "Cancel Task",
					"value": "Cancel Task",
					"action": "Cancel task",
					"description": "Cancels a task.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  Creator of the task.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/task/{{$parameter[\"taskId\"]}}/cancel"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/task/{taskId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Task"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskId",
			"required": true,
			"description": "The ID of the task.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Task"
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
						"Tasks"
					],
					"operation": [
						"Get Task"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/task/{taskId}/cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Cancel Task"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskId",
			"required": true,
			"description": "The ID of the task.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Cancel Task"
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
						"Tasks"
					],
					"operation": [
						"Cancel Task"
					]
				}
			}
		},
];
