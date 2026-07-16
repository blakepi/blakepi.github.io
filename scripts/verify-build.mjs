import { access, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const workflowPath = path.join(root, '.github', 'workflows', 'deploy.yml');
const expectedFiles = [
	'index.html',
	'404.html',
	'about/index.html',
	'research/index.html',
	'software/index.html',
	'software/atlas-kit/index.html',
	'teaching/index.html',
	'blog/index.html',
	'blog/building-reproducible-research-tools/index.html',
	'media/index.html',
	'cv/index.html',
	'contact/index.html',
	'sitemap.xml',
];

const errors = [];

for (const file of expectedFiles) {
	try {
		await access(path.join(dist, file));
	} catch {
		errors.push(`Missing build output: ${file}`);
	}
}

const workflow = await readFile(workflowPath, 'utf8');
for (const required of [
	'pages: write',
	'id-token: write',
	'withastro/action@v6',
	'actions/deploy-pages@v5',
	'build-cmd: npm run verify',
]) {
	if (!workflow.includes(required)) errors.push(`Deployment workflow is missing: ${required}`);
}

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'blakepi.github.io';
const base = process.env.BASE_PATH ?? (repositoryName.endsWith('.github.io') ? '/' : `/${repositoryName}/`);

async function walk(directory) {
	const entries = await readdir(directory, { withFileTypes: true });
	const files = [];
	for (const entry of entries) {
		const fullPath = path.join(directory, entry.name);
		if (entry.isDirectory()) files.push(...await walk(fullPath));
		else files.push(fullPath);
	}
	return files;
}

for (const htmlPath of (await walk(dist)).filter((file) => file.endsWith('.html'))) {
	const html = await readFile(htmlPath, 'utf8');
	const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
	for (const href of hrefs) {
		if (!href.startsWith('/') || href.startsWith('//') || href.includes('#')) continue;
		const clean = href.split('?')[0];
		if (!clean.startsWith(base)) {
			errors.push(`${path.relative(dist, htmlPath)} links outside configured base: ${href}`);
			continue;
		}
		const relative = clean.slice(base.length).replace(/^\//, '');
		const target = relative === ''
			? path.join(dist, 'index.html')
			: path.extname(relative)
				? path.join(dist, relative)
				: path.join(dist, relative, 'index.html');
		try {
			await access(target);
		} catch {
			errors.push(`${path.relative(dist, htmlPath)} has unresolved local link: ${href}`);
		}
	}
}

if (errors.length > 0) {
	console.error('Verification failed:\n' + errors.map((error) => `- ${error}`).join('\n'));
	process.exit(1);
}

console.log('Verification passed: expected routes, internal links, and GitHub Pages workflow are valid.');
