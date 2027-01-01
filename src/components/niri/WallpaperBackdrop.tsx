"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { MATUGEN_THEMES, type ThemeId } from "@/data/themes";

interface WallpaperBackdropProps {
  activeThemeId: ThemeId;
  activeWorkspace: number;
  activeWindowIndex: number;
  overviewOpen: boolean;
  reducedMotion: boolean;
}

export function WallpaperBackdrop({
  activeThemeId,
  activeWorkspace,
  activeWindowIndex,
  overviewOpen,
  reducedMotion,
}: WallpaperBackdropProps) {
  const shiftX = reducedMotion ? 0 : -(activeWindowIndex * 0.9);
  const shiftY = reducedMotion ? 0 : -(activeWorkspace * 0.65);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        initial={false}
        animate={{
          transform: `translate3d(${shiftX}%, ${shiftY}%, 0)`,
        }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 120, damping: 26 }
        }
        className="absolute -inset-[4%] will-change-transform"
      >
        {MATUGEN_THEMES.map((theme) => {
          const visible = theme.id === activeThemeId;
          return (
            <div
              key={theme.id}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                visible ? "opacity-100" : "opacity-0"
              }`}
              style={{ backgroundColor: theme.bg }}
            >
              <Image
                src={theme.wallpaperImage}
                alt=""
                fill
                sizes="100vw"
                priority={theme.id === "carbon-lime"}
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{ backgroundImage: theme.wallpaperGradient }}
              />
            </div>
          );
        })}
      </motion.div>

      {/* Scrim suave por opacidad al abrir Overview (sin filter: blur) */}
      <div
        className={`absolute inset-0 bg-[#060912] transition-opacity duration-300 ease-out ${
          overviewOpen ? "opacity-35" : "opacity-0"
        }`}
      />

      {/* Vignette suave para mantener contraste AA+ en bordes */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 90% 85% at 50% 50%, transparent 45%, rgba(4, 6, 14, 0.42) 100%)",
        }}
      />
    </div>
  );
}
