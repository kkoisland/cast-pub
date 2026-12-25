import RedirectClient from "../../components/RedirectClient";
import { getPublishedSlugs } from "../../lib/articles";

export const getConfig = async () => {
	const slugs = getPublishedSlugs();
	return {
		render: "static" as const,
		staticPaths: slugs.map((slug) => ({ slug })),
	};
};

type Props = {
	slug: string;
};

const RedirectPage = ({ slug }: Props) => (
	<RedirectClient targetUrl={`/ja/articles/${slug}`} />
);

export default RedirectPage;
