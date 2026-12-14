import { useState } from 'react';
import { Check, Copy, FileCode2, FolderOpen, Plus, X } from 'lucide-react';
import type { LocalSourceFile } from '../utils/localFs';

interface SourceFileModalProps {
  file: LocalSourceFile | null;
  loading: boolean;
  error: string | null;
  localRootName: string | null;
  onConnectFolder: () => void;
  onAddToContext: (file: LocalSourceFile) => void;
  onClose: () => void;
}

export function SourceFileModal({
  file,
  loading,
  error,
  localRootName,
  onConnectFolder,
  onAddToContext,
  onClose,
}: SourceFileModalProps) {
  const [copied, setCopied] = useState(false);
  const [added, setAdded] = useState(false);

  if (!file && !loading && !error) return null;

  const handleCopy = async () => {
    if (!file) return;
    await navigator.clipboard.writeText(`// Source: ${file.resolvedPath}\n${file.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleAdd = () => {
    if (!file) return;
    onAddToContext(file);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const lines = file ? file.content.split(/\r?\n/) : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-stone-700 bg-stone-950 text-stone-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-stone-800 bg-stone-900 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <FileCode2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <div className="min-w-0">
              <div className="truncate font-mono text-xs font-semibold text-stone-100">
                {file ? file.resolvedPath : 'Local Source Reader'}
              </div>
              {file && (
                <div className="text-[11px] text-stone-400">
                  {lines.length} lines · {(file.size / 1024).toFixed(1)} KB · Read directly from{' '}
                  {localRootName}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {file && (
              <>
                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex items-center gap-1 rounded-md border border-emerald-700 bg-emerald-900/50 px-2.5 py-1 text-xs font-medium text-emerald-200 hover:bg-emerald-800 cursor-pointer"
                >
                  {added ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  {added ? 'Added to Bundle' : 'Add to LLM Bundle'}
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-md border border-stone-700 bg-stone-800 px-2.5 py-1 text-xs font-medium text-stone-200 hover:bg-stone-700 cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-1 text-stone-400 hover:bg-stone-800 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-auto p-4 font-mono text-xs leading-5">
          {loading && <div className="py-12 text-center text-stone-400">Reading local file...</div>}
          {!loading && error && (
            <div className="rounded-lg border border-amber-700/60 bg-amber-950/40 p-4 text-amber-200 space-y-3">
              <div className="font-sans text-sm font-semibold">Unable to read local file</div>
              <p className="font-sans text-xs leading-5 text-amber-100/90">{error}</p>
              {!localRootName && (
                <button
                  type="button"
                  onClick={onConnectFolder}
                  className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 font-sans text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                >
                  <FolderOpen className="h-3.5 w-3.5" />
                  Connect D:\Development Folder
                </button>
              )}
            </div>
          )}
          {!loading && !error && file && (
            <table className="w-full border-collapse">
              <tbody>
                {lines.map((line, idx) => (
                  <tr key={idx} className="hover:bg-stone-900/70">
                    <td className="select-none pr-4 text-right text-stone-600 align-top w-10">
                      {idx + 1}
                    </td>
                    <td className="whitespace-pre text-stone-200">{line || ' '}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
