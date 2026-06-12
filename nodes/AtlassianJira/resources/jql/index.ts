import type { INodeProperties } from 'n8n-workflow';

export const jqlDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					]
				}
			},
			"options": [
				{
					"name": "Get Auto Complete",
					"value": "Get Auto Complete",
					"action": "Get field reference data (GET)",
					"description": "Returns reference data for JQL searches. This is a downloadable version of the documentation provided in [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ) and [Advanced searching - functions reference](https://confluence.atlassian.com/x/hgORLQ), along with a list of JQL-reserved words. Use this information to assist with the programmatic creation of JQL queries or the validation of queries built in a custom query builder.\n\nTo filter visible field details by project or collapse non-unique fields by field type then [Get field reference data (POST)](#api-rest-api-3-jql-autocompletedata-post) can be used.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/jql/autocompletedata"
						}
					}
				},
				{
					"name": "Get Auto Complete Post",
					"value": "Get Auto Complete Post",
					"action": "Get field reference data (POST)",
					"description": "Returns reference data for JQL searches. This is a downloadable version of the documentation provided in [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ) and [Advanced searching - functions reference](https://confluence.atlassian.com/x/hgORLQ), along with a list of JQL-reserved words. Use this information to assist with the programmatic creation of JQL queries or the validation of queries built in a custom query builder.\n\nThis operation can filter the custom fields returned by project. Invalid project IDs in `projectIds` are ignored. System fields are always returned.\n\nIt can also return the collapsed field for custom fields. Collapsed fields enable searches to be performed across all fields with the same name and of the same field type. For example, the collapsed field `Component - Component[Dropdown]` enables dropdown fields `Component - cf[10061]` and `Component - cf[10062]` to be searched simultaneously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/jql/autocompletedata"
						}
					}
				},
				{
					"name": "Get Field Auto Complete For Query String",
					"value": "Get Field Auto Complete For Query String",
					"action": "Get field auto complete suggestions",
					"description": "Returns the JQL search auto complete suggestions for a field.\n\nSuggestions can be obtained by providing:\n\n *  `fieldName` to get a list of all values for the field.\n *  `fieldName` and `fieldValue` to get a list of values containing the text in `fieldValue`.\n *  `fieldName` and `predicateName` to get a list of all predicate values for the field.\n *  `fieldName`, `predicateName`, and `predicateValue` to get a list of predicate values containing the text in `predicateValue`.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rest/api/3/jql/autocompletedata/suggestions"
						}
					}
				},
				{
					"name": "Parse Jql Queries",
					"value": "Parse Jql Queries",
					"action": "Parse JQL query",
					"description": "Parses and validates JQL queries.\n\nValidation is performed in context of the current user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/jql/parse"
						}
					}
				},
				{
					"name": "Migrate Queries",
					"value": "Migrate Queries",
					"action": "Convert user identifiers to account IDs in JQL queries",
					"description": "Converts one or more JQL queries with user identifiers (username or user key) to equivalent JQL queries with account IDs.\n\nYou may wish to use this operation if your system stores JQL queries and you want to make them GDPR-compliant. For more information about GDPR-related changes, see the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/).\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/jql/pdcleaner"
						}
					}
				},
				{
					"name": "Sanitise Jql Queries",
					"value": "Sanitise Jql Queries",
					"action": "Sanitize JQL queries",
					"description": "Sanitizes one or more JQL queries by converting readable details into IDs where a user doesn't have permission to view the entity.\n\nFor example, if the query contains the clause *project = 'Secret project'*, and a user does not have browse permission for the project \"Secret project\", the sanitized query replaces the clause with *project = 12345\"* (where 12345 is the ID of the project). If a user has the required permission, the clause is not sanitized. If the account ID is null, sanitizing is performed for an anonymous user.\n\nNote that sanitization doesn't make the queries GDPR-compliant, because it doesn't remove user identifiers (username or user key). If you need to make queries GDPR-compliant, use [Convert user identifiers to account IDs in JQL queries](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-jql/#api-rest-api-3-jql-sanitize-post).\n\nBefore sanitization each JQL query is parsed. The queries are returned in the same order that they were passed.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rest/api/3/jql/sanitize"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /rest/api/3/jql/autocompletedata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Get Auto Complete"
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
						"JQL"
					],
					"operation": [
						"Get Auto Complete"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/jql/autocompletedata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Get Auto Complete Post"
					]
				}
			}
		},
		{
			"displayName": "Include Collapsed Fields",
			"name": "includeCollapsedFields",
			"type": "boolean",
			"default": false,
			"description": "Include collapsed fields for fields that have non-unique names.",
			"routing": {
				"send": {
					"property": "includeCollapsedFields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Get Auto Complete Post"
					]
				}
			}
		},
		{
			"displayName": "Project Ids",
			"name": "projectIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of project IDs used to filter the visible field details returned.",
			"routing": {
				"send": {
					"property": "projectIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Get Auto Complete Post"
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
						"JQL"
					],
					"operation": [
						"Get Auto Complete Post"
					]
				}
			}
		},
		{
			"displayName": "GET /rest/api/3/jql/autocompletedata/suggestions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Get Field Auto Complete For Query String"
					]
				}
			}
		},
		{
			"displayName": "Field Name",
			"name": "fieldName",
			"description": "The name of the field.",
			"default": "reporter",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fieldName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Get Field Auto Complete For Query String"
					]
				}
			}
		},
		{
			"displayName": "Field Value",
			"name": "fieldValue",
			"description": "The partial field item name entered by the user.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fieldValue",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Get Field Auto Complete For Query String"
					]
				}
			}
		},
		{
			"displayName": "Predicate Name",
			"name": "predicateName",
			"description": "The name of the [ CHANGED operator predicate](https://confluence.atlassian.com/x/hQORLQ#Advancedsearching-operatorsreference-CHANGEDCHANGED) for which the suggestions are generated. The valid predicate operators are *by*, *from*, and *to*.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "predicateName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Get Field Auto Complete For Query String"
					]
				}
			}
		},
		{
			"displayName": "Predicate Value",
			"name": "predicateValue",
			"description": "The partial predicate item name entered by the user.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "predicateValue",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Get Field Auto Complete For Query String"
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
						"JQL"
					],
					"operation": [
						"Get Field Auto Complete For Query String"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/jql/parse",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Parse Jql Queries"
					]
				}
			}
		},
		{
			"displayName": "Validation",
			"name": "validation",
			"description": "How to validate the JQL query and treat the validation results. Validation options include:\n\n *  `strict` Returns all errors. If validation fails, the query structure is not returned.\n *  `warn` Returns all errors. If validation fails but the JQL query is correctly formed, the query structure is returned.\n *  `none` No validation is performed. If JQL query is correctly formed, the query structure is returned.",
			"default": "strict",
			"type": "options",
			"options": [
				{
					"name": "Strict",
					"value": "strict"
				},
				{
					"name": "Warn",
					"value": "warn"
				},
				{
					"name": "None",
					"value": "none"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "validation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Parse Jql Queries"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Queries",
			"name": "queries",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of queries to parse.",
			"routing": {
				"send": {
					"property": "queries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Parse Jql Queries"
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
						"JQL"
					],
					"operation": [
						"Parse Jql Queries"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/jql/pdcleaner",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Migrate Queries"
					]
				}
			}
		},
		{
			"displayName": "Query Strings",
			"name": "queryStrings",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of queries with user identifiers. Maximum of 100 queries.",
			"routing": {
				"send": {
					"property": "queryStrings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Migrate Queries"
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
						"JQL"
					],
					"operation": [
						"Migrate Queries"
					]
				}
			}
		},
		{
			"displayName": "POST /rest/api/3/jql/sanitize",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Sanitise Jql Queries"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Queries",
			"name": "queries",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The list of JQL queries to sanitize. Must contain unique values. Maximum of 20 queries.",
			"routing": {
				"send": {
					"property": "queries",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"JQL"
					],
					"operation": [
						"Sanitise Jql Queries"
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
						"JQL"
					],
					"operation": [
						"Sanitise Jql Queries"
					]
				}
			}
		},
];
