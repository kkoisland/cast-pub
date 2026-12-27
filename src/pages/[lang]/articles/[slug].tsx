import { categories } from "../../../categories";
import PageWrapper from "../../../components/PageWrapper";
import { SITE_URL } from "../../../constants";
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
	const locale = lang as Locale;
	const article = getArticle(slug, locale);
	if (!article) return <p>Not found</p>;

	const categoryLabel =
		categories.find((c) => c.slug === article.fm.category)?.label[locale] ??
		article.fm.category;

	return (
		<>
			<head>
				<title>{article.fm.title}</title>
				<link
					rel="canonical"
					href={`${SITE_URL}/${locale}/articles/${slug}/`}
				/>
				<link
					rel="alternate"
					hrefLang="ja"
					href={`${SITE_URL}/ja/articles/${slug}/`}
				/>
				<link
					rel="alternate"
					hrefLang="en"
					href={`${SITE_URL}/en/articles/${slug}/`}
				/>
			</head>
			<PageWrapper lang={locale}>
				<div className="px-4">
					<div className="mx-auto max-w-[680px] py-8">
						<h1 className="text-[26px] font-bold leading-[1.4] sm:text-[32px]">
							{article.fm.title}
						</h1>
						<div className="mt-3 flex items-center text-sm text-foreground/60">
							{article.fm.publishedAt && (
								<span>
									{article.fm.publishedAt} ・ {categoryLabel}
								</span>
							)}
							<a
								href={`/${locale === "ja" ? "en" : "ja"}/articles/${slug}/`}
								className="ml-auto text-accent underline"
							>
								{locale === "ja" ? "English で読む" : "日本語で読む"}
							</a>
						</div>
						<div
							className={`article-body article-body--${locale} mt-10`}
							// biome-ignore lint/security/noDangerouslySetInnerHtml: trusted markdown output
							dangerouslySetInnerHTML={{ __html: article.html }}
						/>
					</div>
				</div>
			</PageWrapper>
		</>
	);
};

export default ArticlePage;
