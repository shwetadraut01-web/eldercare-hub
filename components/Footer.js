"use client";

import { useApp } from "@/components/AppProvider";
import { PROJECT_LINKS } from "@/data/data";

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-base text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold text-slate-800">{t.footer.text}</p>
          <p className="mt-1 text-slate-600">{t.footer.patentNote}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-base font-medium">
          <span>{t.footer.author}</span>
          <a
            href={PROJECT_LINKS.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-blue underline-offset-4 hover:underline"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
