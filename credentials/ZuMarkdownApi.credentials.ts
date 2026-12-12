import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ZuMarkdownApi implements ICredentialType {
	name = 'zuMarkdownApi';

	displayName = 'ZuMarkdown API';

	icon = 'file:../nodes/ZuMarkdown/zumarkdown.svg' as const;

	documentationUrl = 'https://github.com/grossartig-automation/n8n-nodes-zumarkdown?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description:
				'Your personal key from zumarkdown.de: log in, open "MCP" in the menu and click "Schlüssel erzeugen". It starts with zmd_.',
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

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://zumarkdown.de',
			url: '/api/v1/balance',
		},
	};
}
