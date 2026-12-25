import type { Locale } from "../types";

type Props = {
	lang: Locale;
};

const HeaderTagline = ({ lang }: Props) => (
	<span className="block text-base text-foreground/50">
		{lang === "en"
			? "Technology and AI, made simple"
			: "技術とAIをわかりやすく"}
	</span>
);

export default HeaderTagline;
