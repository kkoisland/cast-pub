"use client";

import { useState } from "react";
import type { Locale } from "../types";

type Props = {
	lang: Locale;
};

const LocaleSelector = ({ lang }: Props) => {
	const [locale, setLocale] = useState<Locale>(lang);

	const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		const next = e.target.value as Locale;
		setLocale(next);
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
