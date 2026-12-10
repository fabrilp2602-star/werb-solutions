<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Regla irrompible: los hero son estáticos

- Ningún hero puede tener animaciones, transiciones, autoplay, contadores animados, parallax, temporizadores ni efectos de entrada.
- Marca cada hero superior con `data-static-hero`. Mantén sus cambios de contenido instantáneos y sin clases CSS de animación o transición.
- Los componentes compartidos de `components/features/hero/` también deben permanecer libres de movimiento.
- `scripts/check-static-hero.mjs` valida los componentes y bloques hero marcados; `predev` y `prebuild` hacen fallar el proceso si detectan movimiento prohibido.
- Las secciones fuera del hero sí pueden usar reveals y efectos industriales, y deben respetar `prefers-reduced-motion`.
