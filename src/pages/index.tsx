import { categories } from "../categories";
import CategoryFilter from "../components/CategoryFilter";
import PageWrapper from "../components/PageWrapper";
import { SITE_URL } from "../constants";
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
				<link rel="canonical" href={`${SITE_URL}/ja/`} />
				<link rel="alternate" hrefLang="ja" href={`${SITE_URL}/ja/`} />
				<link rel="alternate" hrefLang="en" href={`${SITE_URL}/en/`} />
			</head>
			<PageWrapper lang="ja">
				<div className="px-4 py-8">
					<div className="mx-auto max-w-[680px]">
						<CategoryFilter
							articles={articles}
							categories={categoryList}
							lang="ja"
						/>
					</div>
				</div>
			</PageWrapper>
		</>
	);
};

export default IndexPage;
