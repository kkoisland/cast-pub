import type { Locale } from "../types";
import AboutLink from "./AboutLink";
import DarkModeToggle from "./DarkModeToggle";
import HeaderTagline from "./HeaderTagline";
import HomeLink from "./HomeLink";
import LocaleSelector from "./LocaleSelector";

type Props = {
	lang: Locale;
};

const WakuHeader = ({ lang }: Props) => (
	<header className="px-4 pt-6">
		<div className="mx-auto flex max-w-[680px] items-center justify-between pb-4">
			<div>
				<HomeLink lang={lang} className="inline-block">
					<span className="block bg-gradient-to-r from-red-500 to-amber-400 bg-clip-text text-2xl font-black text-transparent">
						Tech Tidbits
						{lang === "ja" && (
							<span className="hidden sm:inline"> | テック・タイドビッツ</span>
						)}
					</span>
				</HomeLink>
				<HeaderTagline lang={lang} />
			</div>
			<div className="flex items-center gap-4">
				<AboutLink lang={lang} />
				<LocaleSelector lang={lang} />
				<DarkModeToggle />
			</div>
		</div>
	</header>
);

export default WakuHeader;
