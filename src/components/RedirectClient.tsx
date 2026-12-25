"use client";
import { useEffect } from "react";

type Props = {
	targetUrl: string;
};

const RedirectClient = ({ targetUrl }: Props) => {
	useEffect(() => {
		window.location.replace(targetUrl);
	}, [targetUrl]);
	return <p>Redirecting...</p>;
};

export default RedirectClient;
