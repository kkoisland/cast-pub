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
						selected === null
							? "bg-accent text-[var(--btn-active-text)]"
							: "bg-foreground/10"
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
								selected === slug
									? "bg-accent text-[var(--btn-active-text)]"
									: "bg-foreground/10"
							}`}
						>
							{label}（{count}）
						</button>
					);
				})}
			</div>
			<ul>
				{filtered.map((article) => (
					<li
						key={article.slug}
						className="border-t border-[var(--list-sep)] py-[22px] first:border-t-0 first:pt-0"
					>
						<a
							href={`/${lang}/articles/${article.slug}/`}
							className="-mx-2 block rounded px-2 hover:bg-[var(--hover-bg)] focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
						>
							<span className="block text-lg font-bold">{article.title}</span>
							<span className="mt-1 block text-[13px] text-secondary">
								{article.publishedAt}
							</span>
							<p className="mt-1 truncate text-[14px] text-foreground/80">
								{article.excerpt}
							</p>
						</a>
					</li>
				))}
			</ul>
		</>
	);
};

export default CategoryFilter;
