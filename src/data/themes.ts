export type ThemeId = "carbon-lime" | "crimson-ember" | "aurora-emerald" | "sakura-rose";
export type ThemeMode = "auto" | ThemeId;

export interface MatugenTheme {
  id: ThemeId;
  name: string;
  subtitle: string;
  primary: string;
  onPrimary: string;
  secondary: string;
  tertiary: string;
  primaryContainer: string;
  secondaryContainer: string;
  tertiaryContainer: string;
  bg: string;
  surface: string;
  surfaceActive: string;
  surfaceDeep: string;
  surfaceCommitted: string;
  barBg: string;
  ink: string;
  inkSecondary: string;
  inkMuted: string;
  border: string;
  borderSubtle: string;
  accentHover: string;
  wallpaperGradient: string;
  previewGradient: string;
  wallpaperImage: string;
}

export const MATUGEN_THEMES: MatugenTheme[] = [
  {
    id: "carbon-lime",
    name: "Carbon Lime",
    subtitle: "Madrugada de codigo",
    primary: "#a3e635",
    onPrimary: "#0a1404",
    secondary: "#7dd3fc",
    tertiary: "#e2e8f0",
    primaryContainer: "rgba(163, 230, 53, 0.15)",
    secondaryContainer: "rgba(125, 211, 252, 0.14)",
    tertiaryContainer: "rgba(226, 232, 240, 0.13)",
    bg: "#080a0d",
    surface: "rgba(14, 18, 22, 0.72)",
    surfaceActive: "rgba(17, 22, 27, 0.82)",
    surfaceDeep: "rgba(9, 12, 15, 0.76)",
    surfaceCommitted: "rgba(32, 46, 22, 0.58)",
    barBg: "rgba(11, 15, 19, 0.78)",
    ink: "#f3f7f2",
    inkSecondary: "#c2cfc4",
    inkMuted: "#8d9e92",
    border: "rgba(163, 230, 53, 0.28)",
    borderSubtle: "rgba(163, 230, 53, 0.16)",
    accentHover: "#bef264",
    wallpaperImage: "/images/wallpapers/ws1-carbon-lime.webp",
    wallpaperGradient:
      "radial-gradient(ellipse 68% 58% at 14% 18%, rgba(163, 230, 53, 0.16), transparent 60%), radial-gradient(ellipse 56% 50% at 86% 24%, rgba(125, 211, 252, 0.14), transparent 58%), linear-gradient(180deg, rgba(8, 10, 13, 0.24) 0%, rgba(8, 10, 13, 0.42) 100%)",
    previewGradient:
      "linear-gradient(135deg, #4d7c0f 0%, #11161b 55%, #0284c7 100%)",
  },
  {
    id: "crimson-ember",
    name: "Crimson Ember",
    subtitle: "Produccion en ciudad",
    primary: "#fb7185",
    onPrimary: "#24060d",
    secondary: "#fb923c",
    tertiary: "#fbbf24",
    primaryContainer: "rgba(251, 113, 133, 0.16)",
    secondaryContainer: "rgba(251, 146, 60, 0.15)",
    tertiaryContainer: "rgba(251, 191, 36, 0.15)",
    bg: "#10080b",
    surface: "rgba(26, 14, 19, 0.72)",
    surfaceActive: "rgba(31, 16, 22, 0.82)",
    surfaceDeep: "rgba(16, 9, 12, 0.76)",
    surfaceCommitted: "rgba(68, 24, 36, 0.56)",
    barBg: "rgba(21, 11, 15, 0.78)",
    ink: "#fff1f2",
    inkSecondary: "#e2c2c8",
    inkMuted: "#b48f98",
    border: "rgba(251, 113, 133, 0.28)",
    borderSubtle: "rgba(251, 113, 133, 0.16)",
    accentHover: "#fda4af",
    wallpaperImage: "/images/wallpapers/ws2-crimson-ember.webp",
    wallpaperGradient:
      "radial-gradient(ellipse 64% 56% at 80% 24%, rgba(251, 113, 133, 0.18), transparent 60%), radial-gradient(ellipse 58% 52% at 18% 76%, rgba(251, 146, 60, 0.16), transparent 60%), linear-gradient(180deg, rgba(16, 8, 11, 0.24) 0%, rgba(16, 8, 11, 0.44) 100%)",
    previewGradient:
      "linear-gradient(135deg, #be123c 0%, #241016 52%, #ea580c 100%)",
  },
  {
    id: "aurora-emerald",
    name: "Aurora Cloud",
    subtitle: "Laboratorio Cloud e IA",
    primary: "#5eead4",
    onPrimary: "#041b17",
    secondary: "#38bdf8",
    tertiary: "#bef264",
    primaryContainer: "rgba(94, 234, 212, 0.15)",
    secondaryContainer: "rgba(56, 189, 248, 0.15)",
    tertiaryContainer: "rgba(190, 242, 100, 0.14)",
    bg: "#061318",
    surface: "rgba(10, 27, 34, 0.72)",
    surfaceActive: "rgba(12, 31, 39, 0.82)",
    surfaceDeep: "rgba(6, 19, 24, 0.74)",
    surfaceCommitted: "rgba(15, 55, 58, 0.60)",
    barBg: "rgba(8, 22, 28, 0.76)",
    ink: "#ecfdf8",
    inkSecondary: "#b0d4cf",
    inkMuted: "#7fa8a3",
    border: "rgba(94, 234, 212, 0.24)",
    borderSubtle: "rgba(94, 234, 212, 0.16)",
    accentHover: "#8af2e2",
    wallpaperImage: "/images/wallpapers/ws3-aurora-cloud.webp",
    wallpaperGradient:
      "radial-gradient(ellipse 66% 58% at 20% 20%, rgba(94, 234, 212, 0.16), transparent 60%), radial-gradient(ellipse 60% 54% at 82% 28%, rgba(56, 189, 248, 0.16), transparent 60%), linear-gradient(180deg, rgba(6, 19, 24, 0.22) 0%, rgba(6, 19, 24, 0.42) 100%)",
    previewGradient:
      "linear-gradient(135deg, #059669 0%, #0a2530 50%, #0284c7 100%)",
  },
  {
    id: "sakura-rose",
    name: "Sakura Frieren",
    subtitle: "Cerezos bajo luna",
    primary: "#f8b1dc",
    onPrimary: "#24091b",
    secondary: "#c4b5fd",
    tertiary: "#fda4af",
    primaryContainer: "rgba(248, 177, 220, 0.16)",
    secondaryContainer: "rgba(196, 181, 253, 0.16)",
    tertiaryContainer: "rgba(253, 164, 175, 0.15)",
    bg: "#130a16",
    surface: "rgba(31, 16, 36, 0.72)",
    surfaceActive: "rgba(36, 19, 42, 0.82)",
    surfaceDeep: "rgba(19, 10, 23, 0.74)",
    surfaceCommitted: "rgba(74, 32, 64, 0.56)",
    barBg: "rgba(24, 12, 28, 0.76)",
    ink: "#fdf2f8",
    inkSecondary: "#d8b8cc",
    inkMuted: "#aa8aa0",
    border: "rgba(248, 177, 220, 0.26)",
    borderSubtle: "rgba(248, 177, 220, 0.16)",
    accentHover: "#fbc8e7",
    wallpaperImage: "/images/wallpapers/ws4-sakura-frieren.webp",
    wallpaperGradient:
      "radial-gradient(ellipse 68% 56% at 16% 24%, rgba(248, 177, 220, 0.16), transparent 62%), radial-gradient(ellipse 60% 52% at 84% 18%, rgba(196, 181, 253, 0.16), transparent 60%), linear-gradient(180deg, rgba(19, 10, 22, 0.22) 0%, rgba(19, 10, 22, 0.42) 100%)",
    previewGradient:
      "linear-gradient(135deg, #db2777 0%, #241030 52%, #7c3aed 100%)",
  },
];

export const WORKSPACE_THEME_MAP: ThemeId[] = [
  "carbon-lime",
  "crimson-ember",
  "aurora-emerald",
  "sakura-rose",
];

export function getThemeById(id: ThemeId): MatugenTheme {
  return MATUGEN_THEMES.find((t) => t.id === id) ?? MATUGEN_THEMES[0];
}

export function resolveTheme(mode: ThemeMode, activeWorkspace: number): MatugenTheme {
  if (mode === "auto") {
    const id = WORKSPACE_THEME_MAP[activeWorkspace] ?? WORKSPACE_THEME_MAP[0];
    return getThemeById(id);
  }
  return getThemeById(mode);
}
