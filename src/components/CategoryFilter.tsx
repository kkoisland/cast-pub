"use client";

import { useState } from "react";

type Article = {
	slug: string;
	title: string;
	publishedAt: string;
	category: string;
	excerpt: string;
};

type Category = {
	slug: string;
	label: string;
};

type Props = {
	articles: Article[];
	categories: Category[];
	lang: string;
};

const CategoryFilter = ({ articles, categories, lang }: Props) => {
	const [selected, setSelected] = useState<string | null>(null);

	const filtered = selected
		? articles.filter((a) => a.category === selected)
		: articles;

	return (
		<>
			<div className="flex flex-wrap gap-2 border-t border-foreground/10 py-4">
				<button
					type="button"
					onClick={() => setSelected(null)}
					className={`rounded-full px-3 py-1 text-sm ${
						selected === null ? "bg-accent text-white" : "bg-foreground/10"
					}`}
				>
					{lang === "en" ? "All" : "すべて"}（{articles.length}）
				</button>
				{categories.map(({ slug, label }) => {
					const count = articles.filter((a) => a.category === slug).length;
					if (count === 0) return null;
					return (
						<button
							key={slug}
							type="button"
							onClick={() => setSelected(slug)}
							className={`rounded-full px-3 py-1 text-sm ${
								selected === slug ? "bg-accent text-white" : "bg-foreground/10"
							}`}
						>
							{label}（{count}）
						</button>
					);
				})}
			</div>
			<ul>
				{filtered.map((article) => (
					<li key={article.slug} className="py-2">
						<a
							href={`/${lang}/articles/${article.slug}`}
							className="block hover:text-accent"
						>
							<div className="flex flex-wrap items-baseline gap-x-3">
								<span className="font-medium">{article.title}</span>
								<span className="text-sm text-foreground/60">
									{article.publishedAt}
								</span>
							</div>
							<p className="text-sm text-foreground/80">{article.excerpt}</p>
						</a>
					</li>
				))}
			</ul>
		</>
	);
};

export default CategoryFilter;
