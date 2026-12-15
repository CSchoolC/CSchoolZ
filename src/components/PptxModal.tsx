import { useState, useEffect } from "react";
import { X, ExternalLink, FileSpreadsheet } from "lucide-react";
import { LESSONS } from "../data/curriculum";

interface PptxModalProps {
  open: boolean;
  pptxLinks: Record<string, string>;
  onSave: (links: Record<string, string>) => void;
  onClose: () => void;
}

export function PptxModal({ open, pptxLinks, onSave, onClose }: PptxModalProps) {
  const uniqueDecks = Array.from(new Set(LESSONS.map((l) => l.deck)));
  const [draft, setDraft] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      setDraft({ ...pptxLinks });
    }
  }, [open, pptxLinks]);

  if (!open) return null;

  const handleSave = () => {
    const cleaned: Record<string, string> = {};
    for (const deck of uniqueDecks) {
      const val = (draft[deck] || "").trim();
      if (val && /^https?:\/\//i.test(val)) {
        cleaned[deck] = val;
      }
    }
    onSave(cleaned);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pptx-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[85vh] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2
              id="pptx-modal-title"
              className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50"
            >
              Class Slide Decks (.pptx)
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Attach OneDrive, SharePoint, or Google Drive sharing URLs. Saved locally in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close slide manager"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-slate-100 dark:divide-slate-800">
          {uniqueDecks.map((deck) => {
            const val = draft[deck] || "";
            return (
              <div key={deck} className="py-3 first:pt-1 last:pb-1 space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor={`deck-${deck}`}
                    className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    <span className="truncate">{deck}</span>
                  </label>
                  {val && /^https?:\/\//i.test(val) && (
                    <a
                      href={val}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      Test link
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <input
                  id={`deck-${deck}`}
                  type="url"
                  value={val}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, [deck]: e.target.value }))
                  }
                  placeholder="https://..."
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap"
          >
            Save Slide Links
          </button>
        </div>
      </div>
    </div>
  );
}
