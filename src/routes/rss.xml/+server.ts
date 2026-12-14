import { posts } from '#lib/posts.ts';

export const prerender = true;

// change this to your real address once the site is online
const site = 'http://localhost:5173';

const escape = (s: string) =>
	s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function GET() {
	const items = posts
		.map(
			(post) => `
		<item>
			<title>${escape(post.title)}</title>
			<link>${site}/info/news#${post.id}</link>
			<guid>${site}/info/news#${post.id}</guid>
			<pubDate>${new Date(post.date).toUTCString()}</pubDate>
			<description>${escape(post.text)}</description>
		</item>`
		)
		.join('');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
	<channel>
		<title>snepzone</title>
		<link>${site}</link>
		<description>Projects and yapping</description>${items}
	</channel>
</rss>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
}
