import { useIntl } from "react-intl";
import { Link, useSearchParams } from "react-router-dom";
import { categories } from "../categories";
import { articles } from "../articles";
import type { Locale } from "../types";

const ArticleList = () => {
	const intl = useIntl();
	const locale = intl.locale as Locale;
	const [searchParams] = useSearchParams();
	const selectedCategory = searchParams.get("category");

	const filteredArticles = selectedCategory
		? articles.filter((article) => article.category === selectedCategory)
		: articles;

	return (
		<div className="px-4 py-8">
			<div className="mx-auto max-w-4xl">
				{filteredArticles.length === 0 ? (
					<p className="text-foreground/60">
						{intl.formatMessage({ id: "article.empty" })}
					</p>
				) : (
					<ul>
						{filteredArticles.map((article) => {
							const content = article.translations[locale];
							const categoryLabel =
								categories.find((c) => c.slug === article.category)?.label[
									locale
								] ?? article.category;
							return (
								<li key={article.id} className="py-2">
									<Link
										to={`/articles/${article.id}`}
										className="block hover:text-accent"
									>
										<div className="flex flex-wrap items-baseline gap-x-3">
											<span className="font-medium">{content.title}</span>
											<span className="text-sm text-foreground/60">
												{article.publishedAt} ・ {categoryLabel}
											</span>
										</div>
										<p className="text-sm text-foreground/80">
											{content.excerpt}
										</p>
									</Link>
								</li>
							);
						})}
					</ul>
				)}
			</div>
		</div>
	);
};

export default ArticleList;
