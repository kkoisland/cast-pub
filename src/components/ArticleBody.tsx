const LINE_HEIGHT_REM = 1.75;

const renderInline = (text: string) =>
	text
		.split(/\*\*(.+?)\*\*/g)
		.map((part, i) =>
			i % 2 === 1 ? <strong key={part}>{part}</strong> : part,
		);

const ArticleBody = ({ body }: { body: string }) => {
	const segments = body.split(/(\n{2,})/);

	const blocks: Array<
		| { key: string; type: "para"; content: string }
		| { key: string; type: "spacer"; blankLines: number }
	> = [];

	for (let i = 0; i < segments.length; i++) {
		const seg = segments[i];
		if (i % 2 === 1) {
			const blankLines = seg.length - 1;
			if (blankLines > 1) {
				blocks.push({ key: `s${i}`, type: "spacer", blankLines });
			}
		} else if (seg.trim() !== "") {
			blocks.push({ key: `p${i}`, type: "para", content: seg.trim() });
		}
	}

	return (
		<div className="mt-6 space-y-4">
			{blocks.map((block) =>
				block.type === "spacer" ? (
					<div
						key={block.key}
						style={{ height: `${block.blankLines * LINE_HEIGHT_REM}rem` }}
					/>
				) : (
					<p key={block.key} className="text-lg">
						{renderInline(block.content)}
					</p>
				),
			)}
		</div>
	);
};

export default ArticleBody;
