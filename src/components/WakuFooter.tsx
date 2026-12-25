import HomeLink from "./HomeLink";

const WakuFooter = () => (
	<footer className="px-4 py-6">
		<div className="mx-auto flex max-w-4xl items-center justify-between text-sm text-foreground/60">
			<span>© 2026 Tech Tidbits</span>
			<HomeLink className="inline-block">
				<span className="bg-gradient-to-r from-red-500 to-amber-400 bg-clip-text font-black text-transparent">
					Tech Tidbits
				</span>
			</HomeLink>
		</div>
	</footer>
);

export default WakuFooter;
