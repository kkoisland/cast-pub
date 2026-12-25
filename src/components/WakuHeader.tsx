import AboutLink from "./AboutLink";
import DarkModeToggle from "./DarkModeToggle";
import HeaderTagline from "./HeaderTagline";
import HomeLink from "./HomeLink";
import LocaleSelector from "./LocaleSelector";

const WakuHeader = () => (
	<header className="px-4 pt-6">
		<div className="mx-auto flex max-w-4xl items-center justify-between pb-4">
			<div>
				<HomeLink className="inline-block">
					<span className="block bg-gradient-to-r from-red-500 to-amber-400 bg-clip-text text-2xl font-black text-transparent">
						Tech Tidbits | テック・タイドビッツ
					</span>
				</HomeLink>
				<HeaderTagline />
			</div>
			<div className="flex items-center gap-4">
				<AboutLink />
				<LocaleSelector />
				<DarkModeToggle />
			</div>
		</div>
	</header>
);

export default WakuHeader;
