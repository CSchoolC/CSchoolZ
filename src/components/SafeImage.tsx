import { useState } from "react";
import { Microscope } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  caption,
  className = "",
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-teal-50/60 to-slate-200/80 dark:from-slate-900 dark:via-teal-950/40 dark:to-slate-900 text-slate-600 dark:text-slate-300 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Microscope className="w-8 h-8 text-teal-700 dark:text-teal-400 mb-2" strokeWidth={1.5} />
        <p className="text-sm font-medium">{fallbackLabel || alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover block"
      />
      {caption && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent px-4 py-3">
          <p className="text-xs font-medium text-slate-100">{caption}</p>
        </div>
      )}
    </div>
  );
}
