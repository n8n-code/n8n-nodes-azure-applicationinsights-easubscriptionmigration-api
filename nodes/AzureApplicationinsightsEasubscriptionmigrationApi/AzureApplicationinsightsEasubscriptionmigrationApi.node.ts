import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureApplicationinsightsEasubscriptionmigrationApi implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Applicationinsights Easubscriptionmigration API',
                name: 'N8nDevAzureApplicationinsightsEasubscriptionmigrationApi',
                icon: { light: 'file:./azure-applicationinsights-easubscriptionmigration-api.png', dark: 'file:./azure-applicationinsights-easubscriptionmigration-api.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Enterprise APIs migrate to new pricing or rollback to legacy model.',
                defaults: { name: 'Azure Applicationinsights Easubscriptionmigration API' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureApplicationinsightsEasubscriptionmigrationApiApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
