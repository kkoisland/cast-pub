import type { Locale } from "../types";

type Props = {
	lang: Locale;
};

const AboutLink = ({ lang }: Props) => (
	<a
		href={`/${lang}/articles/about/`}
		className="text-sm text-foreground/60 hover:text-foreground"
	>
		About
	</a>
);

export default AboutLink;
