import { useIntl } from "react-intl";
import { Link } from "react-router-dom";

type Props = {
	className?: string;
};

const SiteName = ({ className = "text-2xl" }: Props) => {
	const intl = useIntl();
	return (
		<Link to="/" className="inline-block">
			<span
				className={`block bg-gradient-to-r from-red-500 to-amber-400 bg-clip-text font-black text-transparent ${className}`}
			>
				{intl.formatMessage({ id: "site.name" })}
			</span>
			<span className="block text-base text-foreground/50">
				{intl.formatMessage({ id: "site.tagline" })}
			</span>
		</Link>
	);
};

export default SiteName;
