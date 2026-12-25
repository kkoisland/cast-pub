"use client";

import { useEffect, useState } from "react";

const AboutLink = () => {
	const [lang, setLang] = useState("ja");

	useEffect(() => {
		const match = window.location.pathname.match(/^\/(ja|en)/);
		if (match) setLang(match[1]);
	}, []);

	return (
		<a
			href={`/${lang}/articles/about`}
			className="text-sm text-foreground/60 hover:text-foreground"
		>
			About
		</a>
	);
};

export default AboutLink;
