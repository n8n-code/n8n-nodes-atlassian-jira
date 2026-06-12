import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Create Project",
					"value": "Create Project",
					"action": "Create project",
					"description": "Creates a project based on a project type template, as shown in the following table:\n\n| Project Type Key | Project Template Key |  \n|--|--|  \n| `business` | `com.atlassian.jira-core-project-templates:jira-core-simplified-content-management`, `com.atlassian.jira-core-project-templates:jira-core-simplified-document-approval`, `com.atlassian.jira-core-project-templates:jira-core-simplified-lead-tracking`, `com.atlassian.jira-core-project-templates:jira-core-simplified-process-control`, `com.atlassian.jira-core-project-templates:jira-core-simplified-procurement`, `com.atlassian.jira-core-project-templates:jira-core-simplified-project-management`, `com.atlassian.jira-core-project-templates:jira-core-simplified-recruitment`, `com.atlassian.jira-core-project-templates:jira-core-simplified-task-tracking` |  \n| `service_desk` | `com.atlassian.servicedesk:simplified-it-service-management`, `com.atlassian.servicedesk:simplified-general-service-desk-it`, `com.atlassian.servicedesk:simplified-general-service-desk-business`, `com.atlassian.servicedesk:simplified-internal-service-desk`, `com.atlassian.servicedesk:simplified-external-service-desk`, `com.atlassian.servicedesk:simplified-hr-service-desk`, `com.atlassian.servicedesk:simplified-facilities-service-desk`, `com.atlassian.servicedesk:simplified-legal-service-desk`, `com.atlassian.servicedesk:simplified-analytics-service-desk`, `com.atlassian.servicedesk:simplified-marketing-service-desk`, `com.atlassian.servicedesk:simplified-finance-service-desk` |  \n| `software` | `com.pyxis.greenhopper.jira:gh-simplified-agility-kanban`, `com.pyxis.greenhopper.jira:gh-simplified-agility-scrum`, `com.pyxis.greenhopper.jira:gh-simplified-basic`, `com.pyxis.greenhopper.jira:gh-simplified-kanban-classic`, `com.pyxis.greenhopper.jira:gh-simplified-scrum-classic` |  \nThe project types are available according to the installed Jira features as follows:\n\n *  Jira Core, the default, enables `business` projects.\n *  Jira Service Management enables `service_desk` projects.\n *  Jira Software enables `software` projects.\n\nTo determine which features are installed, go to **Jira settings** > **Apps** > **Manage apps** and review the System Apps list. To add Jira Software or Jira Service Management into a JIRA instance, use **Jira settings** > **Apps** > **Finding new apps**. For more information, see [ Managing add-ons](https://confluence.atlassian.com/x/S31NLg).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/project"
						}
					}
				},
				{
					"name": "Get Recent",
					"value": "Get Recent",
					"action": "Get recent projects",
					"description": "Returns a list of up to 20 projects recently viewed by the user that are still visible to the user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Projects are returned only where the user has one of:\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/recent"
						}
					}
				},
				{
					"name": "Search Projects",
					"value": "Search Projects",
					"action": "Get projects paginated",
					"description": "Returns a [paginated](#pagination) list of projects visible to the user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Projects are returned only where the user has one of:\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/search"
						}
					}
				},
				{
					"name": "Delete Project",
					"value": "Delete Project",
					"action": "Delete project",
					"description": "Deletes a project.\n\nYou can't delete a project if it's archived. To delete an archived project, restore the project and then delete it. To restore a project, use the Jira UI.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}"
						}
					}
				},
				{
					"name": "Get Project",
					"value": "Get Project",
					"action": "Get project",
					"description": "Returns the [project details](https://confluence.atlassian.com/x/ahLpNw) for a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}"
						}
					}
				},
				{
					"name": "Update Project",
					"value": "Update Project",
					"action": "Update project",
					"description": "Updates the [project details](https://confluence.atlassian.com/x/ahLpNw) of a project.\n\nAll parameters are optional in the body of the request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}"
						}
					}
				},
				{
					"name": "Archive Project",
					"value": "Archive Project",
					"action": "Archive project",
					"description": "Archives a project. You can't delete a project if it's archived. To delete an archived project, restore the project and then delete it. To restore a project, use the Jira UI.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/archive"
						}
					}
				},
				{
					"name": "Delete Project Asynchronously",
					"value": "Delete Project Asynchronously",
					"action": "Delete project asynchronously",
					"description": "Deletes a project asynchronously.\n\nThis operation is:\n\n *  transactional, that is, if part of the delete fails the project is not deleted.\n *  [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/delete"
						}
					}
				},
				{
					"name": "Restore",
					"value": "Restore",
					"action": "Restore deleted or archived project",
					"description": "Restores a project that has been archived or placed in the Jira recycle bin.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/restore"
						}
					}
				},
				{
					"name": "Get All Statuses",
					"value": "Get All Statuses",
					"action": "Get all statuses for project",
					"description": "Returns the valid statuses for a project. The statuses are grouped by issue type, as each project has a set of valid issue types and each issue type has a set of valid statuses.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/project/{{$parameter[\"projectIdOrKey\"]}}/statuses"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /rest/api/3/project",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Assignee Type",
			"name": "assigneeType",
			"type": "options",
			"default": "PROJECT_LEAD",
			"description": "The default assignee when creating issues for this project.",
			"options": [
				{
					"name": "PROJECT LEAD",
					"value": "PROJECT_LEAD"
				},
				{
					"name": "UNASSIGNED",
					"value": "UNASSIGNED"
				}
			],
			"routing": {
				"send": {
					"property": "assigneeType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Avatar ID",
			"name": "avatarId",
			"type": "number",
			"default": 0,
			"description": "An integer value for the project's avatar.",
			"routing": {
				"send": {
					"property": "avatarId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Category ID",
			"name": "categoryId",
			"type": "number",
			"default": 0,
			"description": "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
			"routing": {
				"send": {
					"property": "categoryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A brief description of the project.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Field Configuration Scheme",
			"name": "fieldConfigurationScheme",
			"type": "number",
			"default": 0,
			"description": "The ID of the field configuration scheme for the project. Use the [Get all field configuration schemes](#api-rest-api-3-fieldconfigurationscheme-get) operation to get a list of field configuration scheme IDs. If you specify the field configuration scheme you cannot specify the project template key.",
			"routing": {
				"send": {
					"property": "fieldConfigurationScheme",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Issue Security Scheme",
			"name": "issueSecurityScheme",
			"type": "number",
			"default": 0,
			"description": "The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.",
			"routing": {
				"send": {
					"property": "issueSecurityScheme",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Scheme",
			"name": "issueTypeScheme",
			"type": "number",
			"default": 0,
			"description": "The ID of the issue type scheme for the project. Use the [Get all issue type schemes](#api-rest-api-3-issuetypescheme-get) operation to get a list of issue type scheme IDs. If you specify the issue type scheme you cannot specify the project template key.",
			"routing": {
				"send": {
					"property": "issueTypeScheme",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Issue Type Screen Scheme",
			"name": "issueTypeScreenScheme",
			"type": "number",
			"default": 0,
			"description": "The ID of the issue type screen scheme for the project. Use the [Get all issue type screen schemes](#api-rest-api-3-issuetypescreenscheme-get) operation to get a list of issue type screen scheme IDs. If you specify the issue type screen scheme you cannot specify the project template key.",
			"routing": {
				"send": {
					"property": "issueTypeScreenScheme",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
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
			"description": "Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.",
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
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Lead",
			"name": "lead",
			"type": "string",
			"default": "",
			"description": "This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `leadAccountId`.",
			"routing": {
				"send": {
					"property": "lead",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Lead Account ID",
			"name": "leadAccountId",
			"type": "string",
			"default": "",
			"description": "The account ID of the project lead. Either `lead` or `leadAccountId` must be set when creating a project. Cannot be provided with `lead`.",
			"routing": {
				"send": {
					"property": "leadAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the project.",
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
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Notification Scheme",
			"name": "notificationScheme",
			"type": "number",
			"default": 0,
			"description": "The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.",
			"routing": {
				"send": {
					"property": "notificationScheme",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Permission Scheme",
			"name": "permissionScheme",
			"type": "number",
			"default": 0,
			"description": "The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.",
			"routing": {
				"send": {
					"property": "permissionScheme",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Project Template Key",
			"name": "projectTemplateKey",
			"type": "options",
			"default": "com.pyxis.greenhopper.jira:gh-simplified-agility-kanban",
			"description": "A predefined configuration for a project. The type of the `projectTemplateKey` must match with the type of the `projectTypeKey`.",
			"options": [
				{
					"name": "Com Pyxis Greenhopper Jira Gh Simplified Agility Kanban",
					"value": "com.pyxis.greenhopper.jira:gh-simplified-agility-kanban"
				},
				{
					"name": "Com Pyxis Greenhopper Jira Gh Simplified Agility Scrum",
					"value": "com.pyxis.greenhopper.jira:gh-simplified-agility-scrum"
				},
				{
					"name": "Com Pyxis Greenhopper Jira Gh Simplified Basic",
					"value": "com.pyxis.greenhopper.jira:gh-simplified-basic"
				},
				{
					"name": "Com Pyxis Greenhopper Jira Gh Simplified Kanban Classic",
					"value": "com.pyxis.greenhopper.jira:gh-simplified-kanban-classic"
				},
				{
					"name": "Com Pyxis Greenhopper Jira Gh Simplified Scrum Classic",
					"value": "com.pyxis.greenhopper.jira:gh-simplified-scrum-classic"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified It Service Management",
					"value": "com.atlassian.servicedesk:simplified-it-service-management"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified General Service Desk",
					"value": "com.atlassian.servicedesk:simplified-general-service-desk"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified General Service Desk It",
					"value": "com.atlassian.servicedesk:simplified-general-service-desk-it"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified General Service Desk Business",
					"value": "com.atlassian.servicedesk:simplified-general-service-desk-business"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified Internal Service Desk",
					"value": "com.atlassian.servicedesk:simplified-internal-service-desk"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified External Service Desk",
					"value": "com.atlassian.servicedesk:simplified-external-service-desk"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified Hr Service Desk",
					"value": "com.atlassian.servicedesk:simplified-hr-service-desk"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified Facilities Service Desk",
					"value": "com.atlassian.servicedesk:simplified-facilities-service-desk"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified Legal Service Desk",
					"value": "com.atlassian.servicedesk:simplified-legal-service-desk"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified Marketing Service Desk",
					"value": "com.atlassian.servicedesk:simplified-marketing-service-desk"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified Finance Service Desk",
					"value": "com.atlassian.servicedesk:simplified-finance-service-desk"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified Analytics Service Desk",
					"value": "com.atlassian.servicedesk:simplified-analytics-service-desk"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified Halp Service Desk",
					"value": "com.atlassian.servicedesk:simplified-halp-service-desk"
				},
				{
					"name": "Com Atlassian Servicedesk Simplified Custom Project Service Desk",
					"value": "com.atlassian.servicedesk:simplified-custom-project-service-desk"
				},
				{
					"name": "Com Atlassian Jira Core Project Templates Jira Core Simplified Content Management",
					"value": "com.atlassian.jira-core-project-templates:jira-core-simplified-content-management"
				},
				{
					"name": "Com Atlassian Jira Core Project Templates Jira Core Simplified Document Approval",
					"value": "com.atlassian.jira-core-project-templates:jira-core-simplified-document-approval"
				},
				{
					"name": "Com Atlassian Jira Core Project Templates Jira Core Simplified Lead Tracking",
					"value": "com.atlassian.jira-core-project-templates:jira-core-simplified-lead-tracking"
				},
				{
					"name": "Com Atlassian Jira Core Project Templates Jira Core Simplified Process Control",
					"value": "com.atlassian.jira-core-project-templates:jira-core-simplified-process-control"
				},
				{
					"name": "Com Atlassian Jira Core Project Templates Jira Core Simplified Procurement",
					"value": "com.atlassian.jira-core-project-templates:jira-core-simplified-procurement"
				},
				{
					"name": "Com Atlassian Jira Core Project Templates Jira Core Simplified Project Management",
					"value": "com.atlassian.jira-core-project-templates:jira-core-simplified-project-management"
				},
				{
					"name": "Com Atlassian Jira Core Project Templates Jira Core Simplified Recruitment",
					"value": "com.atlassian.jira-core-project-templates:jira-core-simplified-recruitment"
				},
				{
					"name": "Com Atlassian Jira Core Project Templates Jira Core Simplified Task",
					"value": "com.atlassian.jira-core-project-templates:jira-core-simplified-task-"
				}
			],
			"routing": {
				"send": {
					"property": "projectTemplateKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Project Type Key",
			"name": "projectTypeKey",
			"type": "options",
			"default": "software",
			"description": "The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes), which defines the application-specific feature set. If you don't specify the project template you have to specify the project type.",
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
				}
			],
			"routing": {
				"send": {
					"property": "projectTypeKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "A link to information about this project, such as project documentation",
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
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "Workflow Scheme",
			"name": "workflowScheme",
			"type": "number",
			"default": 0,
			"description": "The ID of the workflow scheme for the project. Use the [Get all workflow schemes](#api-rest-api-3-workflowscheme-get) operation to get a list of workflow scheme IDs. If you specify the workflow scheme you cannot specify the project template key.",
			"routing": {
				"send": {
					"property": "workflowScheme",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Project"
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
						"Projects"
					],
					"operation": [
						"Create Project"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/recent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Get Recent"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expanded options include:\n\n *  `description` Returns the project description.\n *  `projectKeys` Returns all project keys associated with a project.\n *  `lead` Returns information about the project lead.\n *  `issueTypes` Returns all issue types associated with the project.\n *  `url` Returns the URL associated with the project.\n *  `permissions` Returns the permissions associated with the project.\n *  `insight` EXPERIMENTAL. Returns the insight details of total issue count and last issue update time for the project.\n *  `*` Returns the project with all available expand options.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Get Recent"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"description": "EXPERIMENTAL. A list of project properties to return for the project. This parameter accepts a comma-separated list. Invalid property names are ignored.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "properties",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Get Recent"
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
						"Projects"
					],
					"operation": [
						"Get Recent"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "Start At",
			"name": "startAt",
			"description": "The index of the first item to return in a page of results (page offset).",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "startAt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return per page.",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "[Order](#ordering) the results by a field.\n\n *  `category` Sorts by project category. A complete list of category IDs is found using [Get all project categories](#api-rest-api-3-projectCategory-get).\n *  `issueCount` Sorts by the total number of issues in each project.\n *  `key` Sorts by project key.\n *  `lastIssueUpdatedTime` Sorts by the last issue update time.\n *  `name` Sorts by project name.\n *  `owner` Sorts by project lead.\n *  `archivedDate` EXPERIMENTAL. Sorts by project archived date.\n *  `deletedDate` EXPERIMENTAL. Sorts by project deleted date.",
			"default": "key",
			"type": "options",
			"options": [
				{
					"name": "Category",
					"value": "category"
				},
				{
					"name": "Category",
					"value": "-category"
				},
				{
					"name": "Category",
					"value": "+category"
				},
				{
					"name": "Key",
					"value": "key"
				},
				{
					"name": "Key",
					"value": "-key"
				},
				{
					"name": "Key",
					"value": "+key"
				},
				{
					"name": "Name",
					"value": "name"
				},
				{
					"name": "Name",
					"value": "-name"
				},
				{
					"name": "Name",
					"value": "+name"
				},
				{
					"name": "Owner",
					"value": "owner"
				},
				{
					"name": "Owner",
					"value": "-owner"
				},
				{
					"name": "Owner",
					"value": "+owner"
				},
				{
					"name": "Issue Count",
					"value": "issueCount"
				},
				{
					"name": "Issue Count",
					"value": "-issueCount"
				},
				{
					"name": "Issue Count",
					"value": "+issueCount"
				},
				{
					"name": "Last Issue Updated Date",
					"value": "lastIssueUpdatedDate"
				},
				{
					"name": "Last Issue Updated Date",
					"value": "-lastIssueUpdatedDate"
				},
				{
					"name": "Last Issue Updated Date",
					"value": "+lastIssueUpdatedDate"
				},
				{
					"name": "Archived Date",
					"value": "archivedDate"
				},
				{
					"name": "Archived Date",
					"value": "+archivedDate"
				},
				{
					"name": "Archived Date",
					"value": "-archivedDate"
				},
				{
					"name": "Deleted Date",
					"value": "deletedDate"
				},
				{
					"name": "Deleted Date",
					"value": "+deletedDate"
				},
				{
					"name": "Deleted Date",
					"value": "-deletedDate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "The project IDs to filter the results by. To include multiple IDs, provide an ampersand-separated list. For example, `id=10000&id=10001`. Up to 50 project IDs can be provided.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "Keys",
			"name": "keys",
			"description": "The project keys to filter the results by. To include multiple keys, provide an ampersand-separated list. For example, `keys=PA&keys=PB`. Up to 50 project keys can be provided.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "keys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "Filter the results using a literal string. Projects with a matching `key` or `name` are returned (case insensitive).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "Type Key",
			"name": "typeKey",
			"description": "Orders results by the [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes). This parameter accepts a comma-separated list. Valid values are `business`, `service_desk`, and `software`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "typeKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "Category ID",
			"name": "categoryId",
			"description": "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "categoryId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "action",
			"description": "Filter results by projects for which the user can:\n\n *  `view` the project, meaning that they have one of the following permissions:\n    \n     *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n     *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n     *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  `browse` the project, meaning that they have the *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  `edit` the project, meaning that they have one of the following permissions:\n    \n     *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n     *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
			"default": "view",
			"type": "options",
			"options": [
				{
					"name": "View",
					"value": "view"
				},
				{
					"name": "Browse",
					"value": "browse"
				},
				{
					"name": "Edit",
					"value": "edit"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Expanded options include:\n\n *  `description` Returns the project description.\n *  `projectKeys` Returns all project keys associated with a project.\n *  `lead` Returns information about the project lead.\n *  `issueTypes` Returns all issue types associated with the project.\n *  `url` Returns the URL associated with the project.\n *  `insight` EXPERIMENTAL. Returns the insight details of total issue count and last issue update time for the project.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "EXPERIMENTAL. Filter results by project status:\n\n *  `live` Search live projects.\n *  `archived` Search archived projects.\n *  `deleted` Search deleted projects, those in the recycle bin.",
			"default": "[\n  \"live\"\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"description": "EXPERIMENTAL. A list of project properties to return for the project. This parameter accepts a comma-separated list.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "properties",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "Property Query",
			"name": "propertyQuery",
			"description": "EXPERIMENTAL. A query string used to search properties. The query string cannot be specified using a JSON object. For example, to search for the value of `nested` from `{\"something\":{\"nested\":1,\"other\":2}}` use `[thepropertykey].something.nested=1`. Note that the propertyQuery key is enclosed in square brackets to enable searching where the propertyQuery key includes dot (.) or equals (=) characters. Note that `thepropertykey` is only returned when included in `properties`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "propertyQuery",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Search Projects"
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
						"Projects"
					],
					"operation": [
						"Search Projects"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rest/api/3/project/{projectIdOrKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Delete Project"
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
						"Projects"
					],
					"operation": [
						"Delete Project"
					]
				}
			}
		},
		{
			"displayName": "Enable Undo",
			"name": "enableUndo",
			"description": "Whether this project is placed in the Jira recycle bin where it will be available for restoration.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "enableUndo",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Delete Project"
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
						"Projects"
					],
					"operation": [
						"Delete Project"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/{projectIdOrKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Get Project"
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
						"Projects"
					],
					"operation": [
						"Get Project"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Note that the project description, issue types, and project lead are included in all responses by default. Expand options include:\n\n *  `description` The project description.\n *  `issueTypes` The issue types associated with the project.\n *  `lead` The project lead.\n *  `projectKeys` All project keys associated with the project.\n *  `issueTypeHierarchy` The project issue type hierarchy.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Get Project"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"description": "A list of project properties to return for the project. This parameter accepts a comma-separated list.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "properties",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Get Project"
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
						"Projects"
					],
					"operation": [
						"Get Project"
					]
				}
			}
		},
		{
			"displayName": "PUT /rest/api/3/project/{projectIdOrKey}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project"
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
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "expand",
			"description": "Use [expand](#expansion) to include additional information in the response. This parameter accepts a comma-separated list. Note that the project description, issue types, and project lead are included in all responses by default. Expand options include:\n\n *  `description` The project description.\n *  `issueTypes` The issue types associated with the project.\n *  `lead` The project lead.\n *  `projectKeys` All project keys associated with the project.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Assignee Type",
			"name": "assigneeType",
			"type": "options",
			"default": "PROJECT_LEAD",
			"description": "The default assignee when creating issues for this project.",
			"options": [
				{
					"name": "PROJECT LEAD",
					"value": "PROJECT_LEAD"
				},
				{
					"name": "UNASSIGNED",
					"value": "UNASSIGNED"
				}
			],
			"routing": {
				"send": {
					"property": "assigneeType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Avatar ID",
			"name": "avatarId",
			"type": "number",
			"default": 0,
			"description": "An integer value for the project's avatar.",
			"routing": {
				"send": {
					"property": "avatarId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Category ID",
			"name": "categoryId",
			"type": "number",
			"default": 0,
			"description": "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation. To remove the project category from the project, set the value to `-1.`",
			"routing": {
				"send": {
					"property": "categoryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A brief description of the project.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Issue Security Scheme",
			"name": "issueSecurityScheme",
			"type": "number",
			"default": 0,
			"description": "The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.",
			"routing": {
				"send": {
					"property": "issueSecurityScheme",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "",
			"description": "Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.",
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
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Lead",
			"name": "lead",
			"type": "string",
			"default": "",
			"description": "This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Cannot be provided with `leadAccountId`.",
			"routing": {
				"send": {
					"property": "lead",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Lead Account ID",
			"name": "leadAccountId",
			"type": "string",
			"default": "",
			"description": "The account ID of the project lead. Cannot be provided with `lead`.",
			"routing": {
				"send": {
					"property": "leadAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the project.",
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
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Notification Scheme",
			"name": "notificationScheme",
			"type": "number",
			"default": 0,
			"description": "The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.",
			"routing": {
				"send": {
					"property": "notificationScheme",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "Permission Scheme",
			"name": "permissionScheme",
			"type": "number",
			"default": 0,
			"description": "The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.",
			"routing": {
				"send": {
					"property": "permissionScheme",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "A link to information about this project, such as project documentation",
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
						"Projects"
					],
					"operation": [
						"Update Project"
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
						"Projects"
					],
					"operation": [
						"Update Project"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/project/{projectIdOrKey}/archive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Archive Project"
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
						"Projects"
					],
					"operation": [
						"Archive Project"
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
						"Projects"
					],
					"operation": [
						"Archive Project"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/project/{projectIdOrKey}/delete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Delete Project Asynchronously"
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
						"Projects"
					],
					"operation": [
						"Delete Project Asynchronously"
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
						"Projects"
					],
					"operation": [
						"Delete Project Asynchronously"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/project/{projectIdOrKey}/restore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Restore"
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
						"Projects"
					],
					"operation": [
						"Restore"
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
						"Projects"
					],
					"operation": [
						"Restore"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/project/{projectIdOrKey}/statuses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Get All Statuses"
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
						"Projects"
					],
					"operation": [
						"Get All Statuses"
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
						"Projects"
					],
					"operation": [
						"Get All Statuses"
					]
				}
			}
		},
];
