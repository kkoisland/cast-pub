import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

const SITE_URL = "https://blog.kkoisland.com";
const contentDir = join(process.cwd(), "content");

function getPublishedSlugs(): string[] {
	const dir = join(contentDir, "ja");
	return readdirSync(dir)
		.filter((f) => f.endsWith(".md") && !f.startsWith("_") && f !== "about.md")
		.flatMap((filename) => {
			const raw = readFileSync(join(dir, filename), "utf-8");
			const { data } = matter(raw);
			return data.published && data.id ? [data.id as string] : [];
		});
}

const slugs = getPublishedSlugs();
const urls: string[] = [
	`${SITE_URL}/`,
	`${SITE_URL}/ja/`,
	`${SITE_URL}/en/`,
	`${SITE_URL}/ja/articles/about`,
	`${SITE_URL}/en/articles/about`,
	...slugs.flatMap((slug) => [
		`${SITE_URL}/ja/articles/${slug}`,
		`${SITE_URL}/en/articles/${slug}`,
	]),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`).join("\n")}
</urlset>
`;

writeFileSync(join(process.cwd(), "public", "sitemap.xml"), xml);
console.log(`Generated sitemap.xml with ${urls.length} URLs`);
