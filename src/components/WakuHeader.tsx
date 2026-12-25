import DarkModeToggle from "./DarkModeToggle";
import LocaleSelector from "./LocaleSelector";

const WakuHeader = () => (
	<header className="px-4 pt-6">
		<div className="mx-auto flex max-w-4xl items-center justify-between pb-4">
			<a href="/" className="inline-block">
				<span className="block bg-gradient-to-r from-red-500 to-amber-400 bg-clip-text text-2xl font-black text-transparent">
					Tech Tidbits | テック・タイドビッツ
				</span>
				<span className="block text-base text-foreground/50">
					技術とAIをわかりやすく
				</span>
			</a>
			<div className="flex items-center gap-4">
				<a
					href="/ja/articles/about"
					className="text-sm text-foreground/60 hover:text-foreground"
				>
					About
				</a>
				<LocaleSelector />
				<DarkModeToggle />
			</div>
		</div>
	</header>
);

export default WakuHeader;
