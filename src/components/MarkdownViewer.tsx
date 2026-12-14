import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ExternalLink, FileCode2 } from 'lucide-react';
import { resolveMarkdownLink } from '../utils/paths';
import { looksLikeSourceFilePath } from '../utils/localFs';

interface MarkdownViewerProps {
  content: string;
  currentPath: string;
  onNavigate: (targetPath: string) => void;
  onOpenSourcePath?: (sourcePath: string) => void;
}

export function MarkdownViewer({
  content,
  currentPath,
  onNavigate,
  onOpenSourcePath,
}: MarkdownViewerProps) {
  return (
    <div className="space-y-4 text-sm leading-relaxed text-stone-800">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="border-b border-stone-200 pb-2 text-2xl font-bold tracking-tight text-stone-950">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-6 border-b border-stone-100 pb-1.5 text-lg font-semibold tracking-tight text-stone-900">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-4 text-base font-semibold text-stone-900">{children}</h3>
          ),
          h4: ({ children }) => (
            <h4 className="mt-3 text-sm font-semibold text-stone-800">{children}</h4>
          ),
          p: ({ children }) => <p className="leading-6 text-stone-700">{children}</p>,
          ul: ({ children }) => (
            <ul className="list-disc space-y-1.5 pl-5 text-stone-700">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal space-y-1.5 pl-5 text-stone-700">{children}</ol>
          ),
          li: ({ children }) => <li className="leading-6">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-amber-400 bg-amber-50/70 px-4 py-2.5 text-stone-700 rounded-r-md">
              {children}
            </blockquote>
          ),
          code: ({ className, children, ...props }) => {
            const rawText = String(children);
            const isBlock = Boolean(className) || rawText.includes('\n');
            if (isBlock) {
              return (
                <code
                  className="block overflow-x-auto rounded-lg bg-stone-900 p-4 text-xs leading-5 text-stone-100"
                  {...props}
                >
                  {children}
                </code>
              );
            }

            if (onOpenSourcePath && looksLikeSourceFilePath(rawText)) {
              return (
                <button
                  type="button"
                  onClick={() => onOpenSourcePath(rawText)}
                  title="Read real file from connected D:\Development folder"
                  className="inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-xs font-medium text-emerald-900 border border-emerald-200 hover:bg-emerald-100 hover:border-emerald-400 cursor-pointer text-left align-baseline"
                >
                  <FileCode2 className="h-3 w-3 shrink-0 text-emerald-700" />
                  <span>{children}</span>
                </button>
              );
            }

            return (
              <code
                className="rounded bg-stone-100 px-1.5 py-0.5 text-xs font-medium text-stone-800 border border-stone-200"
                {...props}
              >
                {children}
              </code>
            );
          },
          pre: ({ children }) => <pre className="my-3 overflow-hidden rounded-lg">{children}</pre>,
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto rounded-lg border border-stone-200">
              <table className="w-full border-collapse text-left text-xs">{children}</table>
            </div>
          ),
          thead: ({ children }) => <thead className="bg-stone-100 text-stone-800">{children}</thead>,
          th: ({ children }) => (
            <th className="border-b border-stone-200 px-3 py-2 font-semibold">{children}</th>
          ),
          td: ({ children }) => (
            <td className="border-b border-stone-100 px-3 py-2 align-top text-stone-700">
              {children}
            </td>
          ),
          hr: () => <hr className="my-6 border-stone-200" />,
          a: ({ href, children }) => {
            const resolved = href ? resolveMarkdownLink(currentPath, href) : null;
            if (resolved) {
              return (
                <button
                  type="button"
                  onClick={() => onNavigate(resolved)}
                  className="inline font-medium text-amber-800 underline decoration-amber-400/80 underline-offset-2 hover:text-amber-950 hover:decoration-amber-700 cursor-pointer text-left"
                >
                  {children}
                </button>
              );
            }
            if (href && /^https?:\/\//i.test(href)) {
              return (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-sky-700 underline underline-offset-2 hover:text-sky-900"
                >
                  {children}
                  <ExternalLink className="h-3 w-3" />
                </a>
              );
            }
            return <span className="font-medium text-stone-700">{children}</span>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
