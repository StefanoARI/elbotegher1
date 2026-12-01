import { useState } from "react";
import { Gift, Sparkles } from "lucide-react";
import { getCategoryFallbackImage } from "../data/storeContent";

interface ProductImageProps {
  src: string;
  alt: string;
  categorySlug: string;
  className?: string;
  paddingClass?: string;
}

export function ProductImage({
  src,
  alt,
  categorySlug,
  className = "",
  paddingClass = "p-4",
}: ProductImageProps) {
  const categoryFallback = getCategoryFallbackImage(categorySlug);
  const [stage, setStage] = useState<"primary" | "category" | "css">(
    src ? "primary" : "category"
  );

  if (categorySlug === "gift-card") {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#17201a] via-[#223128] to-[#0f1611] text-[#faf8f4] p-2 text-center border border-[#3a4d41] ${className}`}
        aria-label={alt}
      >
        <Gift className="w-5 h-5 text-[#e9cb6b] mb-1" strokeWidth={1.7} />
        <span className="font-editorial text-[10px] font-semibold tracking-wide text-[#e9cb6b] leading-tight">
          El Botegher
        </span>
        <span className="text-[8px] uppercase tracking-widest text-[#d5cfc2]">
          Gift Card
        </span>
      </div>
    );
  }

  if (stage === "css") {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#f2efe8] to-[#e6dfd1] text-[#5c594f] p-4 text-center ${className}`}
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 text-[#9a7408] mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium leading-snug line-clamp-2 max-w-[160px]">
          {alt}
        </span>
      </div>
    );
  }

  const isPrimary = stage === "primary";
  const activeSrc = isPrimary ? src : categoryFallback;

  return (
    <img
      src={activeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => {
        if (stage === "primary") {
          setStage("category");
        } else {
          setStage("css");
        }
      }}
      className={
        isPrimary
          ? `w-full h-full object-contain ${paddingClass} mix-blend-multiply ${className}`
          : `w-full h-full object-cover ${className}`
      }
    />
  );
}
