import { useIntl } from "react-intl";
import jaRaw from "/content/ja/about.md?raw";
import enRaw from "/content/en/about.md?raw";
import { parseFrontmatter } from "../utils/frontmatter";
import { SITE_NAME } from "../constants";
import type { Locale } from "../types";

const bodyByLocale: Record<Locale, string> = {
	ja: parseFrontmatter(jaRaw).body,
	en: parseFrontmatter(enRaw).body,
};

const headingByLocale: Record<Locale, string> = {
	ja: "このブログについて",
	en: "About this blog",
};

const authorByLocale: Record<Locale, string> = {
	ja: "筆者",
	en: "Author",
};

const About = () => {
	const intl = useIntl();
	const locale = intl.locale as Locale;

	return (
		<div className="mx-auto max-w-2xl px-4 py-8">
			<div className="rounded-lg border border-foreground/10 p-8">
				<p className="text-xs font-semibold tracking-widest text-foreground/40 uppercase">
					{SITE_NAME}
				</p>
				<h1 className="mt-4 text-2xl font-medium">{headingByLocale[locale]}</h1>
				<div className="mt-6 space-y-4">
					{bodyByLocale[locale].split("\n\n").map((paragraph) => (
						<p key={paragraph}>{paragraph}</p>
					))}
				</div>
				<div className="mt-8 border-t border-foreground/10 pt-6">
					<p className="text-xs font-semibold tracking-widest text-foreground/40 uppercase">
						{authorByLocale[locale]}
					</p>
					<a
						href="https://www.kkoisland.com"
						target="_blank"
						rel="noreferrer"
						className="mt-2 inline-block text-sm hover:text-accent"
					>
						kkoisland.com →
					</a>
				</div>
			</div>
		</div>
	);
};

export default About;
