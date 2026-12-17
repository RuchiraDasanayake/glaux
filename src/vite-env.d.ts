/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LEDGER_URL?: string;
  /** Where the Glaux Akuru installers are served from (the R2 bucket's public origin and prefix). */
  readonly VITE_AKURU_DOWNLOADS?: string;
  readonly AKURU_DEMO: boolean;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
