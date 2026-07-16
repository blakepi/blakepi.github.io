import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

const staticRoutes = ['', 'about/', 'research/', 'software/', 'teaching/', 'blog/', 'media/', 'cv/', 'contact/'];

export const GET: APIRoute = async () => {
	const [posts, projects] = await Promise.all([
		getCollection('blog', ({ data }) => !data.draft),
		getCollection('projects'),
	]);
	const root = new URL(import.meta.env.BASE_URL, import.meta.env.SITE);
	const routes = [
		...staticRoutes,
		...posts.map((post) => `blog/${post.id}/`),
		...projects.map((project) => `software/${project.id}/`),
	];
	const body = routes
		.map((route) => `  <url><loc>${new URL(route, root).href}</loc></url>`)
		.join('\n');

	return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`, {
		headers: { 'Content-Type': 'application/xml' },
	});
};
