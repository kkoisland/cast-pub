import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { ArticleFrontmatter, Locale } from "../types";

const contentDir = join(process.cwd(), "content");

type ArticleFile = {
	filename: string;
	fm: ArticleFrontmatter;
	body: string;
};

function readArticleFiles(lang: string): ArticleFile[] {
	const dir = join(contentDir, lang);
	return readdirSync(dir)
		.filter((f) => f.endsWith(".md") && !f.startsWith("_") && f !== "about.md")
		.map((filename) => {
			const raw = readFileSync(join(dir, filename), "utf-8");
			const { data, content } = matter(raw);
			const fm = data as Record<string, unknown>;
			if (fm.publishedAt instanceof Date) {
				fm.publishedAt = fm.publishedAt.toISOString().slice(0, 10);
			}
			if (fm.updatedAt instanceof Date) {
				fm.updatedAt = fm.updatedAt.toISOString().slice(0, 10);
			}
			return {
				filename,
				fm: fm as unknown as ArticleFrontmatter,
				body: content.trim(),
			};
		});
}

export function getPublishedSlugs(): string[] {
	return readArticleFiles("ja")
		.filter((f) => f.fm.published && f.fm.id)
		.sort((a, b) => b.fm.publishedAt.localeCompare(a.fm.publishedAt))
		.map((f) => f.fm.id);
}

export function getArticle(
	slug: string,
	lang: Locale,
): { fm: ArticleFrontmatter; html: string } | null {
	const jaFiles = readArticleFiles("ja");
	const jaFile = jaFiles.find((f) => f.fm.id === slug);
	if (!jaFile) return null;

	if (lang === "ja") {
		return {
			fm: jaFile.fm,
			html: String(marked.parse(jaFile.body)),
		};
	}

	try {
		const enRaw = readFileSync(
			join(contentDir, "en", jaFile.filename),
			"utf-8",
		);
		const { data, content } = matter(enRaw);
		const rawFm = data as Record<string, unknown>;
		if (rawFm.publishedAt instanceof Date) {
			rawFm.publishedAt = rawFm.publishedAt.toISOString().slice(0, 10);
		}
		if (rawFm.updatedAt instanceof Date) {
			rawFm.updatedAt = rawFm.updatedAt.toISOString().slice(0, 10);
		}
		const fm = rawFm as unknown as ArticleFrontmatter;
		return {
			fm: { ...fm, id: slug },
			html: String(marked.parse(content.trim())),
		};
	} catch {
		return {
			fm: jaFile.fm,
			html: String(marked.parse(jaFile.body)),
		};
	}
}

export function getPublishedArticles() {
	return readArticleFiles("ja")
		.filter((f) => f.fm.published && f.fm.id)
		.sort((a, b) => b.fm.publishedAt.localeCompare(a.fm.publishedAt))
		.map((f) => ({
			slug: f.fm.id,
			title: f.fm.title,
			publishedAt: String(f.fm.publishedAt),
			category: f.fm.category,
			excerpt: `${f.body.slice(0, 125)}…`,
		}));
}
