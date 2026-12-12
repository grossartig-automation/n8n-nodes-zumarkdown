import {
	NodeConnectionTypes,
	type IExecuteSingleFunctions,
	type IHttpRequestOptions,
	type INodeType,
	type INodeTypeDescription,
} from 'n8n-workflow';

// Umwandlungen dauern: YouTube meist unter einer Minute, lange Audiodateien einige Minuten.
const TEN_MINUTES = 10 * 60 * 1000;

// n8n setzt bei deklarativen Knoten nach dem Routing pauschal 5 Minuten (oder den Wert aus
// den Knoten-Optionen). preSend läuft danach: ohne eigene Angabe warten wir 10 Minuten.
async function allowLongConversion(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	const { timeout } = this.getNodeParameter('requestOptions', {}) as { timeout?: number };
	if (!timeout) requestOptions.timeout = TEN_MINUTES;
	return requestOptions;
}

export class ZuMarkdown implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ZuMarkdown',
		name: 'zuMarkdown',
		icon: { light: 'file:zumarkdown.svg', dark: 'file:zumarkdown.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description:
			'Turn YouTube videos, podcast episodes and audio files into AI-ready Markdown with summary, chapters and transcript',
		defaults: {
			name: 'ZuMarkdown',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'zuMarkdownApi', required: true }],
		requestDefaults: {
			baseURL: 'https://zumarkdown.de',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'YouTube to Markdown',
						value: 'youtube',
						action: 'Convert a video to markdown',
						description:
							'Summary, key points, chapters with timestamps and the full transcript from the video captions. The first conversion each day is free, then 1 credit.',
						routing: {
							request: { method: 'POST', url: '/api/v1/youtube' },
							send: { preSend: [allowLongConversion] },
						},
					},
					{
						name: 'Audio to Markdown',
						value: 'audio',
						action: 'Convert a podcast episode or audio file to markdown',
						description:
							'Spotify or Apple Podcasts episode, or a link to an audio or video file. Free once a day up to 10 minutes, otherwise 1 credit per started hour.',
						routing: {
							request: { method: 'POST', url: '/api/v1/audio' },
							send: { preSend: [allowLongConversion] },
						},
					},
					{
						name: 'Get Credit Balance',
						value: 'balance',
						action: 'Get the credit balance',
						description: 'How many credits are left on the account',
						routing: {
							request: { method: 'GET', url: '/api/v1/balance' },
						},
					},
				],
				default: 'youtube',
			},
			{
				displayName: 'Video URL',
				name: 'url',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'https://www.youtube.com/watch?v=…',
				description: 'Link to a YouTube video. Shorts, youtu.be and live recordings work too.',
				displayOptions: { show: { operation: ['youtube'] } },
				routing: { send: { type: 'body', property: 'url' } },
			},
			{
				displayName: 'Audio URL',
				name: 'url',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'https://open.spotify.com/episode/…',
				description:
					'A Spotify or Apple Podcasts episode link, a direct link to an MP3, M4A, WAV or video file, or a Dropbox or Google Drive share link. Spotify-exclusive shows do not work.',
				displayOptions: { show: { operation: ['audio'] } },
				routing: { send: { type: 'body', property: 'url' } },
			},
		],
	};
}
