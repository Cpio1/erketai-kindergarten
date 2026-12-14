"use client";

import { ExternalLink, Eye, FileText, FolderOpen, Hourglass, MessageCircle } from "lucide-react";
import { branches } from "@/lib/branches";
import { useSite } from "./Providers";
import { Reveal, SectionHead, toneClasses } from "./ui";

/**
 * Құжаттар: әр филиалдың жеке Cloud Mail.ru папкасы.
 * Сілтемелер lib/branches.ts → documentsUrl / documentFiles өрістерінде.
 * Екі филиалдың құжаттарын араластырмаңыз.
 */
export function Documents() {
  const { t, lang } = useSite();
  return (
    <section id="documents" aria-labelledby="documents-title" className="section">
      <div className="wrap">
        <SectionHead id="documents-title" eyebrow={t.documents.eyebrow} title={t.documents.title} lead={t.documents.lead} />

        <ul className="mt-6 grid gap-3 md:mt-7 md:grid-cols-2 md:gap-4">
          {branches.map((b, i) => {
            const tone = toneClasses[b.tone];
            const ready = Boolean(b.documentsUrl);
            const files = b.documentFiles;
            return (
              <Reveal
                as="li"
                key={b.id}
                delay={i * 0.06}
                className={`card flex min-w-0 flex-col gap-3.5 p-4 sm:p-5 ${i === 0 ? "shape-b" : "shape-d"}`}
              >
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${tone.soft} ${tone.text}`}>
                    <FolderOpen className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 id={`docs-${b.id}`} className="font-display text-base font-semibold text-ink">
                      {b.name[lang]}
                    </h3>
                    <p className="mt-0.5 text-[14px] text-ink-soft">
                      {t.documents.folder} · Cloud Mail.ru
                    </p>
                  </div>
                </div>

                {files.length > 0 && (
                  <ul className="grid gap-2">
                    {files.map((f) => (
                      <li key={f.url} className="flex min-w-0 items-center gap-2.5 rounded-2xl bg-cream px-3 py-2.5">
                        <FileText className={`h-4 w-4 shrink-0 ${tone.text}`} aria-hidden />
                        <span className="min-w-0 flex-1 break-words text-[14px] font-semibold text-ink">{f.title}</span>
                        <a
                          href={f.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.documents.view}: ${f.title}`}
                          className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] font-extrabold ${tone.chip}`}
                        >
                          <Eye className="h-4 w-4" aria-hidden />
                          {t.documents.view}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {ready ? (
                  <a
                    href={b.documentsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.documents.open}: ${b.name[lang]}`}
                    className="btn btn-primary btn-sm w-full"
                  >
                    {t.documents.open}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                ) : (
                  <span className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-cream px-4 text-sm font-extrabold text-ink-soft">
                    <Hourglass className="h-4 w-4" aria-hidden />
                    {t.documents.pending}
                  </span>
                )}
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-4 flex items-start gap-2 text-[14px] text-ink-soft sm:text-[15px]">
          <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden />
          <p>{t.documents.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
