"use client";

import Image from "next/image";
import { useState } from "react";

export function Logo() {
  const [showImage, setShowImage] = useState(true);

  return (
    <span className="flex items-center gap-3">
      {showImage ? (
        <Image
          src="/images/amino-logo.svg"
          alt="AMINO Resto & Café logo"
          width={42}
          height={42}
          className="rounded-full bg-[#fff1d2] object-contain p-1"
          onError={() => setShowImage(false)}
          priority
        />
      ) : (
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d9a44166] bg-[#2b1a10] text-sm font-black text-[#f6d681] shadow-[0_0_25px_rgba(217,164,65,.18)]">
          A
        </span>
      )}
      <span className="leading-tight">
        <span className="block text-sm tracking-[.2em] text-[#f6d681]">AMINO</span>
        <span className="block text-xs font-semibold tracking-[.08em] text-[#fff1d2cc]">Resto &amp; Café</span>
      </span>
    </span>
  );
}
