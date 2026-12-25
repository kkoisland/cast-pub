import type { ReactNode } from "react";
import type { Locale } from "../types";
import WakuFooter from "./WakuFooter";
import WakuHeader from "./WakuHeader";

type Props = {
	lang: Locale;
	children: ReactNode;
};

const PageWrapper = ({ lang, children }: Props) => (
	<>
		<WakuHeader lang={lang} />
		{children}
		<WakuFooter lang={lang} />
	</>
);

export default PageWrapper;
