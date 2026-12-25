"use client";

import { useEffect, useState } from "react";

const HeaderTagline = () => {
	const [isEn, setIsEn] = useState(false);

	useEffect(() => {
		setIsEn(window.location.pathname.startsWith("/en"));
	}, []);

	return (
		<span className="block text-base text-foreground/50">
			{isEn ? "Technology and AI, made simple" : "技術とAIをわかりやすく"}
		</span>
	);
};

export default HeaderTagline;
