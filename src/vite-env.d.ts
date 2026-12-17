/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SINGULARITY_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
