import type { ReactNode } from "react";
import type { Locale } from "../types";

type Props = {
	lang: Locale;
	children: ReactNode;
	className?: string;
};

const HomeLink = ({ lang, children, className }: Props) => (
	<a href={lang === "en" ? "/en/" : "/"} className={className}>
		{children}
	</a>
);

export default HomeLink;
