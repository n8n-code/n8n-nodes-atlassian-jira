import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AtlassianJiraApi implements ICredentialType {
        name = 'N8nDevAtlassianJiraApi';

        displayName = 'Atlassian Jira API';

        icon: Icon = { light: 'file:../nodes/AtlassianJira/atlassian-jira.png', dark: 'file:../nodes/AtlassianJira/atlassian-jira.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://your-domain.atlassian.net',
                        required: true,
                        placeholder: 'https://your-domain.atlassian.net',
                        description: 'The base URL of your Atlassian Jira API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
