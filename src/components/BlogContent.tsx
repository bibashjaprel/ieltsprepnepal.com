function parseBlogContent(raw: string) {
  const lines = raw.split("\n").map((l) => l.trim());
  const blocks: Array<{ type: "p" | "h2"; text: string }> = [];
  for (const line of lines) {
    if (!line) continue;
    if (line.startsWith("## ")) {
      blocks.push({ type: "h2", text: line.replace(/^##\s+/, "") });
    } else {
      blocks.push({ type: "p", text: line });
    }
  }
  return blocks;
}

type BlogContentProps = {
  content: string;
};

export function BlogContent({ content }: BlogContentProps) {
  const blocks = parseBlogContent(content);
  return (
    <div className="max-w-none">
      {blocks.map((b, i) =>
        b.type === "h2" ? (
          <h2 key={i} className="mt-10 text-xl font-bold text-slate-900 first:mt-0">
            {b.text}
          </h2>
        ) : (
          <p key={i} className="mt-4 text-slate-700 first:mt-0">
            {b.text}
          </p>
        ),
      )}
    </div>
  );
}
