"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE_COPY } from "@/data/mostar";

interface CopyAddressButtonProps {
  address: string;
}

export function CopyAddressButton({ address }: CopyAddressButtonProps) {
  const { lang } = useLanguage();
  const locationCopy = SITE_COPY[lang].location;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex h-12 items-center gap-2 rounded-full border border-[#e6ddd0] bg-[#fffdf9] px-5 text-xs font-semibold text-[#2b211b] transition hover:border-[#2b211b] active:scale-95"
    >
      <span>
        {copied ? locationCopy.copiedAddressBtn : locationCopy.copyAddressBtn}
      </span>
    </button>
  );
}
