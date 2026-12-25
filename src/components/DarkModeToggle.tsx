"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "cast-pub:dark-mode";

const DarkModeToggle = () => {
	const [isDark, setIsDark] = useState(false);

	useEffect(() => {
		const stored = localStorage.getItem(STORAGE_KEY);
		const dark =
			stored !== null
				? stored === "true"
				: window.matchMedia("(prefers-color-scheme: dark)").matches;
		setIsDark(dark);
	}, []);

	const toggle = () => {
		const next = !isDark;
		setIsDark(next);
		document.documentElement.setAttribute(
			"data-theme",
			next ? "dark" : "light",
		);
		localStorage.setItem(STORAGE_KEY, String(next));
	};

	return (
		<button
			type="button"
			onClick={toggle}
			className="text-foreground/60 hover:text-foreground"
			aria-label="Toggle dark mode"
		>
			{isDark ? <Moon size={18} /> : <Sun size={18} />}
		</button>
	);
};

export default DarkModeToggle;
