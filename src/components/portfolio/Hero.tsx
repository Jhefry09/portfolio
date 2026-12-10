"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, FilePdf } from "@phosphor-icons/react";
import { PROFILE } from "@/data/profile";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100dvh] items-center pt-20 pb-12"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <motion.div
          className="lg:col-span-6"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#4f8ff7]">
            BACKEND · CLOUD · IA
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-[#eef2f8] md:text-5xl lg:text-6xl">
            {PROFILE.heroHeadline}
          </h1>

          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#9aa8bf] sm:text-lg">
            {PROFILE.heroSubtext}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#4f8ff7] px-5 py-3 text-sm font-semibold text-[#0b0f17] transition-all hover:bg-[#6ba2ff] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ff7]"
            >
              <span>Explorar proyectos</span>
              <ArrowDownRight size={17} weight="bold" />
            </a>

            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#232f45] bg-[#131926] px-5 py-3 text-sm font-semibold text-[#eef2f8] transition-all hover:border-[#4f8ff7]/60 hover:bg-[#1a2233] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ff7]"
            >
              <FilePdf size={17} weight="bold" className="text-[#e0a952]" />
              <span>Descargar CV</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-6"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative overflow-hidden rounded-xl border border-[#232f45] bg-[#131926] shadow-[0_24px_80px_rgba(79,143,247,0.12)]">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/images/hero-pixel.png"
                alt="Jhefry Cabanillas programando en su estacion de trabajo"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0f17]/40 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
