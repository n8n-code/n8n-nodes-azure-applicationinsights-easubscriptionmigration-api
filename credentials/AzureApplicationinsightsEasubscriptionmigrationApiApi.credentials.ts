import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureApplicationinsightsEasubscriptionmigrationApiApi implements ICredentialType {
        name = 'N8nDevAzureApplicationinsightsEasubscriptionmigrationApiApi';

        displayName = 'Azure Applicationinsights Easubscriptionmigration API';

        icon: Icon = { light: 'file:../nodes/AzureApplicationinsightsEasubscriptionmigrationApi/azure-applicationinsights-easubscriptionmigration-api.png', dark: 'file:../nodes/AzureApplicationinsightsEasubscriptionmigrationApi/azure-applicationinsights-easubscriptionmigration-api.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Applicationinsights Easubscriptionmigration API server',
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
