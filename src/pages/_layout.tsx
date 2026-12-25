import "../index.css";
import type { ReactNode } from "react";
import HtmlLang from "../components/HtmlLang";
import WakuFooter from "../components/WakuFooter";
import WakuHeader from "../components/WakuHeader";

type Props = {
	children: ReactNode;
};

const darkModeScript = `(function(){var s=localStorage.getItem("cast-pub:dark-mode");var d=s!==null?s==="true":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",d?"dark":"light");})();`;

const Layout = ({ children }: Props) => (
	<>
		{/* biome-ignore lint/security/noDangerouslySetInnerHtml: trusted inline script */}
		<script dangerouslySetInnerHTML={{ __html: darkModeScript }} />
		<div className="min-h-screen bg-background text-foreground">
			<HtmlLang />
			<WakuHeader />
			{children}
			<WakuFooter />
		</div>
	</>
);

export default Layout;
