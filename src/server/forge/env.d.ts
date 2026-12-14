/** Nitro replaces `import.meta.dev` at build time: `true` only under `pnpm dev`. */
interface ImportMeta {
  readonly dev?: boolean;
}
