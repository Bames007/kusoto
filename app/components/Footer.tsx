"use client";

import { ArrowUp, ExternalLink } from "lucide-react";
import { scrollToId } from "../lib/scroll";

const EBCOM_URL = "https://www.ebcomtechnologies.com";

export default function Footer() {
  return (
    <footer className="relative bg-ink text-ivory">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between lg:px-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/40">
          Built by{" "}
          <a
            href={EBCOM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-champagne transition-colors hover:text-ivory"
          >
            EBCom Technologies
            <ExternalLink size={11} strokeWidth={1.6} />
          </a>
        </p>

        <button
          onClick={() => scrollToId("#top")}
          className="inline-flex items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/40 transition-colors hover:text-champagne md:self-auto"
        >
          Back to top
          <ArrowUp size={13} strokeWidth={1.5} />
        </button>
      </div>
    </footer>
  );
}
