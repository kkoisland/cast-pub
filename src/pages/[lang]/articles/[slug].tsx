import { categories } from "../../../categories";
import { getArticle, getPublishedSlugs } from "../../../lib/articles";
import type { Locale } from "../../../types";

export const getConfig = async () => {
	const slugs = [...getPublishedSlugs(), "about"];
	return {
		render: "static" as const,
		// each inner array: [lang, slug] — values for each dynamic segment in order
		staticPaths: (["ja", "en"] as Locale[]).flatMap((lang) =>
			slugs.map((slug) => [lang, slug]),
		),
	};
};

type Props = {
	params: { lang: string; slug: string };
};

const ArticlePage = async ({ params: { lang, slug } }: Props) => {
	const article = getArticle(slug, lang as Locale);
	if (!article) return <p>Not found</p>;

	const categoryLabel =
		categories.find((c) => c.slug === article.fm.category)?.label[
			lang as Locale
		] ?? article.fm.category;

	return (
		<>
			<head>
				<title>{article.fm.title}</title>
				<link rel="alternate" hrefLang="ja" href={`/ja/articles/${slug}`} />
				<link rel="alternate" hrefLang="en" href={`/en/articles/${slug}`} />
			</head>
			<div className="mx-auto max-w-4xl px-4 py-8">
				<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
					<h1 className="text-2xl font-medium">{article.fm.title}</h1>
					{article.fm.publishedAt && (
						<span className="text-sm text-foreground/60">
							{article.fm.publishedAt} ・ {categoryLabel}
						</span>
					)}
					<a
						href={`/${lang === "ja" ? "en" : "ja"}/articles/${slug}`}
						className="ml-auto text-sm hover:text-accent"
					>
						{lang === "ja" ? "English で読む" : "日本語で読む"}
					</a>
				</div>
				<div
					className="article-body mt-6"
					// biome-ignore lint/security/noDangerouslySetInnerHtml: trusted markdown output
					dangerouslySetInnerHTML={{ __html: article.html }}
				/>
			</div>
		</>
	);
};

export default ArticlePage;
