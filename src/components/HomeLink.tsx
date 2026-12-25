"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

type Props = {
	children: ReactNode;
	className?: string;
};

const HomeLink = ({ children, className }: Props) => {
	const [href, setHref] = useState("/");

	useEffect(() => {
		if (window.location.pathname.startsWith("/en")) {
			setHref("/en/");
		}
	}, []);

	return (
		<a href={href} className={className}>
			{children}
		</a>
	);
};

export default HomeLink;
