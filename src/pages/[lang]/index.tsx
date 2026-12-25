import { categories } from "../../categories";
import CategoryFilter from "../../components/CategoryFilter";
import { getPublishedArticlesLocalized } from "../../lib/articles";
import type { Locale } from "../../types";

export const getConfig = async () => ({
	render: "static" as const,
	staticPaths: [["ja"], ["en"]],
});

type Props = {
	params: { lang: string };
};

const LangIndexPage = async ({ params: { lang } }: Props) => {
	const articles = getPublishedArticlesLocalized(lang as Locale);
	const categoryList = categories.map((c) => ({
		slug: c.slug,
		label: c.label[lang as Locale],
	}));

	return (
		<>
			<head>
				<title>Tech Tidbits | テック・タイドビッツ</title>
				<link rel="alternate" hrefLang="ja" href="/ja/" />
				<link rel="alternate" hrefLang="en" href="/en/" />
			</head>
			<div className="px-4 py-8">
				<div className="mx-auto max-w-4xl">
					<CategoryFilter
						articles={articles}
						categories={categoryList}
						lang={lang}
					/>
				</div>
			</div>
		</>
	);
};

export default LangIndexPage;
