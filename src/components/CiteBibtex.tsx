import { Check, Copy, Quote } from 'lucide-react';
import { useEffect, useId, useState } from 'react';

/** "Cite" toggle that reveals a BibTeX entry with a copy button. */
export function CiteBibtex({ bibtex }: { bibtex: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!isCopied) return;
    const id = window.setTimeout(() => setIsCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [isCopied]);

  // The clipboard can be refused by the browser; the entry stays selectable in that case.
  const copy = () => navigator.clipboard?.writeText(bibtex).then(() => setIsCopied(true), () => {});

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-rosewood underline-offset-4 hover:underline"
      >
        Cite
        <Quote size={13} />
      </button>

      <div id={panelId} hidden={!isOpen} className="w-full rounded-lg border border-line bg-paper p-3">
        <div className="mb-2 flex items-center justify-between gap-3 font-mono text-xs text-muted">
          <span>BibTeX</span>
          <button
            type="button"
            onClick={copy}
            className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-rosewood"
          >
            {isCopied ? <Check size={13} /> : <Copy size={13} />}
            <span aria-live="polite">{isCopied ? 'copied' : 'copy'}</span>
          </button>
        </div>
        <pre className="whitespace-pre-wrap break-words font-mono text-[0.7rem] leading-5 text-ink">{bibtex}</pre>
      </div>
    </>
  );
}
