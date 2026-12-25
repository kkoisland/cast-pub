import { categories } from "../categories";
import CategoryFilter from "../components/CategoryFilter";
import { getPublishedArticles } from "../lib/articles";

export const getConfig = async () => ({ render: "static" as const });

const IndexPage = async () => {
	const articles = getPublishedArticles();
	const categoryList = categories.map((c) => ({
		slug: c.slug,
		label: c.label.ja,
	}));

	return (
		<>
			<head>
				<title>Tech Tidbits | テック・タイドビッツ</title>
				<link rel="alternate" hrefLang="ja" href="/" />
				<link rel="alternate" hrefLang="en" href="/en/" />
			</head>
			<div className="px-4 py-8">
				<div className="mx-auto max-w-4xl">
					<CategoryFilter
						articles={articles}
						categories={categoryList}
						lang="ja"
					/>
				</div>
			</div>
		</>
	);
};

export default IndexPage;
