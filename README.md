# n8n-nodes-zumarkdown

n8n community node for [ZuMarkdown](https://zumarkdown.de). It turns YouTube videos, podcast episodes and audio files into AI-ready Markdown:

- YAML frontmatter with title, source, duration and language
- a short summary and key points
- chapters with timestamps
- the full verbatim transcript

Use the output in AI agents, to feed Notion, Obsidian or Google Drive, or as context for Claude, ChatGPT and NotebookLM.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Example](#example) · [Pricing](#pricing)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation. The package name is `n8n-nodes-zumarkdown`.

## Operations

| Operation | What it does | Cost |
|---|---|---|
| YouTube to Markdown | Any YouTube video with captions (manual or auto-generated). Shorts, `youtu.be` and live recordings work too. | 1 credit per video |
| Audio to Markdown | A Spotify or Apple Podcasts episode link, a direct link to an audio or video file (MP3, M4A, WAV, OGG, FLAC, MP4, MOV, WEBM), or a Dropbox or Google Drive share link. Up to 3 hours. | 1 credit per started hour |
| Get Credit Balance | Credits left on the account | free |

Podcast episodes are taken from the podcast's public RSS feed, the same source every podcast app uses. Shows that are exclusive to Spotify have no public feed and do not work.

The node can also be used as a tool by the n8n AI Agent.

### Output

```json
{
  "markdown": "---\ntitle: ...\n---\n\n# ...",
  "filename": "2026-12-12_episode-title.md",
  "title": "Episode title",
  "language": "de",
  "durationSeconds": 5528,
  "creditsLeft": 37
}
```

## Credentials

1. Log in at [zumarkdown.de](https://zumarkdown.de).
2. Open **MCP** in the menu and click **Schlüssel erzeugen** (create key).
3. In n8n, create a **ZuMarkdown API** credential and paste the key. It starts with `zmd_`.

The key is shown only once. Creating a new key revokes the old one.

## Example

Form Trigger with a field for a link → **ZuMarkdown: YouTube to Markdown** with `{{ $json.link }}` → Google Drive or Notion, using the `markdown` and `filename` fields.

## Pricing

The first conversion each day is free (a YouTube video, or audio up to 10 minutes). After that, conversions are paid with ZuMarkdown credits: 10 credits cost 2.99 EUR, with no subscription, and credits never expire. See [zumarkdown.de/#preise](https://zumarkdown.de/#preise).

## Resources

- [ZuMarkdown](https://zumarkdown.de)
- [ZuMarkdown MCP server](https://zumarkdown.de/mcp) for Claude, ChatGPT and Cursor
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

## License

MIT
