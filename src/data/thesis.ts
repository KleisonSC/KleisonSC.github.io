/**
 * Undergraduate thesis (TCC) section data.
 *
 * Only keys, ordering and asset filenames live here; all human-readable text is
 * in the `thesis` message namespace (translatable). The numeric results quoted
 * in the messages come straight from the final report
 * ("Influência dos Vazios nas Propriedades de Rigidez dos Materiais", UFC, 2026)
 * — nothing is invented.
 */

/** Three materials investigated. */
export const materials = [{ key: "asphalt" }, { key: "concrete" }, { key: "pla" }] as const;

export type MethodPhase = "theory" | "experimental" | "numerical";

export type MethodStep = {
  n: number;
  key: string; // i18n key under thesis.methodology.steps
  phase: MethodPhase;
  file: string; // basename of the matching video/poster in /public/tcc
};

/**
 * The nine animations built for the defense, in narrative order: theory →
 * experiment → simulation. `file` maps to /tcc/videos/<file>.mp4 and
 * /tcc/posters/<file>.png.
 */
export const methodSteps: MethodStep[] = [
  { n: 1, key: "porosity", phase: "theory", file: "01_porosidade" },
  { n: 2, key: "homogenization", phase: "theory", file: "02_homogeneizacao" },
  { n: 3, key: "viscoelasticity", phase: "theory", file: "03_viscoelasticidade" },
  { n: 4, key: "model2s2p1d", phase: "theory", file: "04_2s2p1d" },
  { n: 5, key: "tts", phase: "theory", file: "05_superposicao_tt" },
  { n: 6, key: "irt", phase: "experimental", file: "06_ensaio_irt" },
  { n: 7, key: "signals", phase: "experimental", file: "07_sinais" },
  { n: 8, key: "microstructure", phase: "numerical", file: "08_microestrutura" },
  { n: 9, key: "inverse", phase: "numerical", file: "09_analise_inversa" },
];

/**
 * Locales that have their own rendered animation set under
 * /public/tcc/videos/<locale>/. The base /tcc/videos folder holds the
 * Portuguese originals. A locale not listed here falls back to the Portuguese
 * animations with a small note. (French is fully rendered; English and Spanish
 * still need their Manim+LaTeX renders.)
 */
export const localizedVideoLocales: string[] = ["fr"];

/**
 * Of the localized video locales above, those that also ship matching poster
 * stills under /public/tcc/posters/<locale>/. Base Portuguese posters always
 * exist; a localized set without posters simply shows the clip's first frame.
 */
export const localizedPosterLocales: string[] = [];

/** Headline result cards. */
export const resultCards = [
  { key: "pla" },
  { key: "asphalt" },
  { key: "concrete" },
  { key: "irtUtm" },
] as const;

/**
 * Figures reused from the report: two that show the modelling (they read well
 * visually) and two that show the actual results.
 */
export const figures = [
  { key: "voronoi", file: "pt_voronoi" },
  { key: "fem", file: "pt_kubc_subc" },
  { key: "plaResults", file: "results_pla" },
  { key: "asphaltResults", file: "results_asphalt" },
] as const;

/** Synthesis points shown in the conclusions block. */
export const conclusionKeys = ["c1", "c2", "c3", "c4"] as const;

/**
 * Downloadable documents. The base /tcc/docs folder holds the Portuguese
 * original; a localized report, when it exists, lives under
 * /tcc/docs/<locale>/ with the same filenames. A locale not listed in
 * `localizedDocLocales` serves the Portuguese file (the download note already
 * states the language).
 */
export const thesisDocs = {
  dir: "/tcc/docs",
  pdf: "TCC_Kleison_Silva_2026.pdf",
  docx: "TCC_Kleison_Silva_2026.docx",
};

/**
 * Locales that ship their own translated report under /tcc/docs/<locale>/.
 * Empty for now: the thesis is written in Portuguese, so every locale serves
 * the Portuguese file until a translation is produced.
 */
export const localizedDocLocales: string[] = ["en", "es", "fr"];
