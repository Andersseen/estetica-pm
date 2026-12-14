/** Nitro sustituye `import.meta.dev` al compilar: `true` solo con `pnpm dev`. */
interface ImportMeta {
  readonly dev?: boolean;
}
