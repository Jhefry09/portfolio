"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MagnifyingGlass, List, X } from "@phosphor-icons/react";

interface NavbarProps {
  onOpenPalette: () => void;
}

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#grafo", label: "Grafo" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-[#232f45] bg-[#0b0f17]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="#inicio"
          className="flex items-center gap-3 rounded-lg py-1 pr-2 text-sm font-semibold tracking-tight text-[#eef2f8] transition-colors hover:text-[#4f8ff7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ff7]"
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-lg border border-[#e0a952]/50 bg-[#131926]">
            <Image
              src="/images/dev-pixel.png"
              alt="Jhefry Cabanillas"
              fill
              sizes="32px"
              className="object-cover"
            />
          </span>
          <span className="whitespace-nowrap">Jhefry Cabanillas</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegacion principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[#9aa8bf] transition-colors hover:text-[#eef2f8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ff7]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 rounded-lg border border-[#232f45] bg-[#131926] px-3 py-1.5 text-xs font-medium text-[#9aa8bf] transition-colors hover:border-[#4f8ff7]/60 hover:text-[#eef2f8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ff7]"
            aria-label="Abrir buscador rapido"
          >
            <MagnifyingGlass size={15} weight="bold" className="text-[#4f8ff7]" />
            <span className="hidden sm:inline whitespace-nowrap">Buscar</span>
            <kbd className="hidden rounded border border-[#232f45] bg-[#0b0f17] px-1.5 py-0.5 font-mono text-[10px] text-[#9aa8bf] sm:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#232f45] bg-[#131926] text-[#eef2f8] md:hidden"
            aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-[#232f45] bg-[#0b0f17]/95 px-4 py-3 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Navegacion movil">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#9aa8bf] transition-colors hover:bg-[#131926] hover:text-[#eef2f8]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
