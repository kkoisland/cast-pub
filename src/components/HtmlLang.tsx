"use client";

import { useEffect } from "react";

const HtmlLang = () => {
	useEffect(() => {
		const match = window.location.pathname.match(/^\/(ja|en)/);
		document.documentElement.lang = match ? match[1] : "ja";
	}, []);

	return null;
};

export default HtmlLang;
