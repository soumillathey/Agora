import React from "react";

type Props = {
  className?: string;
  title?: string;
  /** Sits the mark on a light tile so its dark core stays visible on dark backgrounds. */
  inverse?: boolean;
};

/** Official Mesto mark (public/mesto-logo.png). */
export const MestoMark: React.FC<Props> = ({ className = "h-6 w-auto", title = "Mesto", inverse = false }) => {
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img src="/mesto-logo.png" alt={title} className={`${className} object-contain`} />;
  if (!inverse) return img;
  return <span className="inline-flex rounded-[8px] bg-[#f6f8f3] p-1">{img}</span>;
};

/** Mark + wordmark lockup. */
export const MestoLogo: React.FC<Props & { wordmarkClassName?: string }> = ({
  className = "h-6 w-auto",
  wordmarkClassName = "text-2xl",
  inverse = false,
}) => (
  <span className="inline-flex items-center gap-2.5">
    <MestoMark className={className} title="" inverse={inverse} />
    <span className={`font-sans font-bold tracking-tight ${wordmarkClassName}`}>MESTO</span>
  </span>
);
