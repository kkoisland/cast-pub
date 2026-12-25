"use client";

import { useEffect, useState } from "react";

const LocaleSelector = () => {
	const [locale, setLocale] = useState<"ja" | "en">("ja");

	useEffect(() => {
		const match = window.location.pathname.match(/^\/(ja|en)/);
		if (match) setLocale(match[1] as "ja" | "en");
	}, []);

	const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		const next = e.target.value as "ja" | "en";
		const path = window.location.pathname;
		if (path.match(/^\/(ja|en)\//)) {
			window.location.href = path.replace(/^\/(ja|en)\//, `/${next}/`);
		} else {
			window.location.href = `/${next}/`;
		}
	};

	return (
		<select
			value={locale}
			onChange={handleChange}
			className="rounded border border-foreground/20 bg-background px-2 py-1 text-sm"
		>
			<option value="ja">日本語</option>
			<option value="en">English</option>
		</select>
	);
};

export default LocaleSelector;
