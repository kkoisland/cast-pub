import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useIntl } from "react-intl";
import { useLocaleContext } from "../i18n";
import type { Locale } from "../i18n";
import { ENABLE_MULTILINGUAL, LOCALES } from "../constants";
import { categories } from "../categories";
import { articles } from "../articles";
import SiteName from "./SiteName";

const DARK_MODE_KEY = "cast-pub:dark-mode";

const Header = () => {
	const intl = useIntl();
	const { locale, setLocale } = useLocaleContext();
	const [isDark, setIsDark] = useState(() =>
		document.documentElement.classList.contains("dark"),
	);
	const location = useLocation();
	const [searchParams] = useSearchParams();

	useEffect(() => {
		document.documentElement.classList.toggle("dark", isDark);
		localStorage.setItem(DARK_MODE_KEY, String(isDark));
	}, [isDark]);

	// undefined = no active; null = "All" active; string = that category active
	let activeCategory: string | null | undefined;
	if (location.pathname === "/") {
		activeCategory = searchParams.get("category");
	} else {
		const match = location.pathname.match(/^\/articles\/([^/]+)/);
		if (match) {
			const article = articles.find((a) => a.id === match[1]);
			activeCategory = article?.category;
		}
	}

	return (
		<header className="px-4 pt-6">
			<div className="mx-auto flex max-w-4xl items-center justify-between pb-4">
				<SiteName />
				<div className="flex items-center gap-4">
					<Link
						to="/articles/about"
						className="text-sm text-foreground/60 hover:text-foreground"
					>
						About
					</Link>
					{ENABLE_MULTILINGUAL && (
						<select
							value={locale}
							onChange={(e) => setLocale(e.target.value as Locale)}
							className="rounded border border-foreground/20 bg-background px-2 py-1 text-sm"
						>
							{LOCALES.map((l) => (
								<option key={l.code} value={l.code}>
									{l.label}
								</option>
							))}
						</select>
					)}
					<button
						type="button"
						onClick={() => setIsDark((prev) => !prev)}
						className="text-foreground/60 hover:text-foreground"
						aria-label="Toggle dark mode"
					>
						{isDark ? <Moon size={18} /> : <Sun size={18} />}
					</button>
				</div>
			</div>
			<div className="mx-auto flex max-w-4xl flex-wrap gap-2 border-t border-foreground/10 py-4">
				<Link
					to="/"
					className={`rounded-full px-3 py-1 text-sm ${
						activeCategory === null
							? "bg-accent text-white"
							: "bg-foreground/10"
					}`}
				>
					{intl.formatMessage({ id: "article.all" })}（{articles.length}）
				</Link>
				{categories
					.map((category) => ({
						...category,
						count: articles.filter((a) => a.category === category.slug).length,
					}))
					.filter(({ count }) => count > 0)
					.map(({ slug, label, count }) => (
						<Link
							key={slug}
							to={`/?category=${slug}`}
							className={`rounded-full px-3 py-1 text-sm ${
								activeCategory === slug
									? "bg-accent text-white"
									: "bg-foreground/10"
							}`}
						>
							{label[locale]}（{count}）
						</Link>
					))}
			</div>
		</header>
	);
};

export default Header;
