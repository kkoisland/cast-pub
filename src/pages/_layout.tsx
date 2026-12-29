import "../index.css";
import type { ReactNode } from "react";

type Props = {
	children: ReactNode;
};

const initScript = `(function(){var s=localStorage.getItem("cast-pub:dark-mode");var d=s!==null?s==="true":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",d?"dark":"light");document.documentElement.lang=window.location.pathname.startsWith("/en")?"en":"ja";})();`;

const gaScript = `(function(){
  if(location.hostname!=="blog.kkoisland.com")return;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments);};
  gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"});
  gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",region:["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"]});
  gtag("js",new Date());
  gtag("config","G-R4HDMLNVQ4",{allow_google_signals:false,allow_ad_personalization_signals:false});
  var s=document.createElement("script");
  s.async=true;
  s.src="https://www.googletagmanager.com/gtag/js?id=G-R4HDMLNVQ4";
  document.head.appendChild(s);
})();`;

const Layout = ({ children }: Props) => (
	<>
		<head>
			<link rel="icon" href="/favicon.ico" />
			<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
		</head>
		{/* biome-ignore lint/security/noDangerouslySetInnerHtml: trusted inline script */}
		<script dangerouslySetInnerHTML={{ __html: initScript }} />
		{/* biome-ignore lint/security/noDangerouslySetInnerHtml: trusted inline script */}
		<script dangerouslySetInnerHTML={{ __html: gaScript }} />
		<div className="min-h-screen bg-background text-foreground">{children}</div>
	</>
);

export default Layout;
