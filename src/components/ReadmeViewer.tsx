import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSanitize from 'rehype-sanitize';

interface ReadmeViewerProps {
  markdown: string;
}

export function ReadmeViewer({ markdown }: ReadmeViewerProps) {
  return (
    <div className="prose-hud space-y-4 text-sm leading-relaxed text-[#B7D0CA]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSanitize]}
        components={{
          h1: ({ children }) => (
            <h1 className="border-b border-emerald-500/20 pb-2 text-2xl font-bold text-white">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-6 border-b border-emerald-500/15 pb-1.5 text-xl font-semibold text-emerald-200">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-4 text-lg font-semibold text-cyan-200">{children}</h3>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 underline decoration-cyan-500/40 underline-offset-2 hover:text-emerald-300"
            >
              {children}
            </a>
          ),
          code: ({ className, children }) => {
            const isBlock = Boolean(className);
            if (isBlock) {
              return (
                <code className="block overflow-x-auto rounded-xl border border-emerald-500/20 bg-[#050B09] p-4 font-mono-hud text-xs text-emerald-200">
                  {children}
                </code>
              );
            }
            return (
              <code className="rounded bg-[#0E201B] px-1.5 py-0.5 font-mono-hud text-xs text-emerald-200">
                {children}
              </code>
            );
          },
          ul: ({ children }) => <ul className="list-disc space-y-1.5 pl-5">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal space-y-1.5 pl-5">{children}</ol>,
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-emerald-400/50 pl-4 italic text-[#8EA9A2]">
              {children}
            </blockquote>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
