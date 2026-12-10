"use client";

import { useState } from "react";
import { Check, Copy, EnvelopeSimple, FilePdf, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { PROFILE } from "@/data/profile";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer id="contacto" className="border-t border-[#232f45] bg-[#090d14] py-16">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-end lg:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#eef2f8] sm:text-3xl">
            Contacto directo
          </h2>
          <p className="mt-2 max-w-[50ch] text-sm leading-relaxed text-[#9aa8bf]">
            Disponible para oportunidades Backend, Cloud e integracion de IA en Lima o remoto.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#232f45] bg-[#131926] px-4 py-2.5 text-xs font-semibold text-[#eef2f8] transition-colors hover:border-[#4f8ff7]/60 active:scale-[0.98]"
            >
              {copied ? (
                <>
                  <Check size={16} weight="bold" className="text-[#5bb386]" />
                  <span>Correo copiado</span>
                </>
              ) : (
                <>
                  <Copy size={16} weight="bold" className="text-[#4f8ff7]" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#4f8ff7] px-4 py-2.5 text-xs font-semibold text-[#0b0f17] transition-colors hover:bg-[#6ba2ff] active:scale-[0.98]"
            >
              <EnvelopeSimple size={16} weight="bold" />
              <span>Enviar correo</span>
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#232f45] bg-[#131926] px-3.5 py-2 text-xs font-medium text-[#9aa8bf] transition-colors hover:border-[#4f8ff7]/60 hover:text-[#eef2f8]"
          >
            <GithubLogo size={16} weight="bold" />
            <span>GitHub</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#232f45] bg-[#131926] px-3.5 py-2 text-xs font-medium text-[#9aa8bf] transition-colors hover:border-[#4f8ff7]/60 hover:text-[#eef2f8]"
          >
            <LinkedinLogo size={16} weight="bold" />
            <span>LinkedIn</span>
          </a>

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#232f45] bg-[#131926] px-3.5 py-2 text-xs font-medium text-[#9aa8bf] transition-colors hover:border-[#e0a952]/70 hover:text-[#eef2f8]"
          >
            <FilePdf size={16} weight="bold" className="text-[#e0a952]" />
            <span>CV PDF</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
