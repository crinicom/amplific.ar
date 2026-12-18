import { useEffect } from 'react';
import { X } from 'lucide-react';

interface DiagramLightboxProps {
  src: string;
  title: string;
  caption: string;
  onClose: () => void;
}

export default function DiagramLightbox({
  src,
  title,
  caption,
  onClose,
}: DiagramLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091324]/80 p-4 backdrop-blur-xs sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5">
          <div>
            <h3 className="font-display text-base font-bold text-[#0F1E36]">
              {title}
            </h3>
            <p className="text-xs text-slate-500">{caption}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista ampliada"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0F1E36] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[calc(92vh-72px)] overflow-auto bg-[#F8FAFC] p-3 sm:p-6">
          <img
            src={src}
            alt={title}
            referrerPolicy="no-referrer"
            className="mx-auto w-full rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
