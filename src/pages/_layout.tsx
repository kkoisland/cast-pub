import "../index.css";
import type { ReactNode } from "react";

type Props = {
	children: ReactNode;
};

const initScript = `(function(){var s=localStorage.getItem("cast-pub:dark-mode");var d=s!==null?s==="true":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",d?"dark":"light");document.documentElement.lang=window.location.pathname.startsWith("/en")?"en":"ja";})();`;

const Layout = ({ children }: Props) => (
	<>
		<head>
			<link rel="icon" href="/favicon.ico" />
			<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
		</head>
		{/* biome-ignore lint/security/noDangerouslySetInnerHtml: trusted inline script */}
		<script dangerouslySetInnerHTML={{ __html: initScript }} />
		<div className="min-h-screen bg-background text-foreground">{children}</div>
	</>
);

export default Layout;
