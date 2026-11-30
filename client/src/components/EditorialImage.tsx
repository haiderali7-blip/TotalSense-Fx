import { useState } from "react";
import { FiBarChart2 } from "react-icons/fi";

interface EditorialImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function EditorialImage({ src, alt, title, className = "" }: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 p-8 text-center text-slate-600 ${className}`}
      >
        <FiBarChart2 className="h-8 w-8 text-[#074738]" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-700">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
