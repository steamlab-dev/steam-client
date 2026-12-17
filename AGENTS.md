# Repository Engineering & Style Guide

Keep all hand-written code consistent with one TypeScript style. Biome enforces formatting and syntax rules (`npm run fix` / `npm run check`); the structural rules below must be followed manually.

## 1. Formatting & Lint Rules

- Enforce via Biome (`biome.json`): 2 spaces, LF endings, 100-char line width, double quotes, trailing commas, semicolons, block braces, `T[]` arrays, `import type` / `export type`, `node:` protocol for Node built-ins, `const` over `let`, template literals, zero `!` non-null assertions, `noEnum`, `noParameterProperties`, `noDefaultExport`, `useReadonlyClassProperties`, and `noExplicitAny`.
- Respect `tsconfig.json` (`strict`, `verbatimModuleSyntax`, `noImplicitOverride`, `noUncheckedIndexedAccess`); avoid `any` in `src/`.

## 2. File & Directory Structure

- Keep the existing layered dependency boundaries:
  - `src/common/`: shared cross-layer utilities (`steam-language/` is generated—do not hand-edit).
  - `src/connection/`: transport, proxies, WebSocket framing, and connection pipeline (never imports `steam-protocol` or `steam-client`).
  - `src/steam-protocol/`: protobuf loading, packet parsing, message handlers, messengers, heartbeats, `SteamProtocol` (never imports `steam-client`).
  - `src/steam-client/`: `SteamClient`, auth flow, CM discovery, failure classifier, `ConnectionCoordinator`, services, and client handlers.
- Use `kebab-case.ts` for all hand-written source and test filenames (`client-playing-session-state.ts`, not `PascalCase.ts`).

## 3. Where Things Must Live

- **`types.ts` (per module/submodule):** Place **all** exported `interface` and `type` definitions in `types.ts`. Never embed exported interfaces or types inside class or helper implementation files.
- **File-local helper types:** Non-exported `interface` / `type` aliases used strictly inside one file belong in that file above the class or helper using them.
- **`error.ts` (per module):** Place `*Subsystem` unions and module error classes extending `GenericError` in `error.ts`.
- **`index.ts`:** Keep entrypoints (`src/index.ts`, `src/csgo.ts`, `src/webui.ts`) and module barrels strictly for re-exports or wiring factories—zero business logic.
- **Imports:** Use `@/...` path aliases (`@/common/...`, `@/connection/...`, `@/steam-protocol/...`, `@/steam-client/...`) across modules; relative `./` is allowed only inside the same module subfolder.

## 4. Coding Conventions

- **File header comment:** Start every hand-written source, test, script, and TypeScript config file (excluding generated files under `src/common/steam-language/`) with a concise, semi-technical JSDoc block (`/** ... */`, or `#` comment below the shebang in shell scripts) explaining **why** the file exists so a new developer can understand its role in the project.
- Prefer named exports (`export class Name`, `export function ...`, `export const ...`) over `export default`; avoid `export default` outside tool/framework config files.
- Prefer plain exported functions or contract objects over static-only `private constructor() {}` classes, and avoid `I`-prefixed interface aliases.
- Order class members consistently: `static` constants/factories → fields (`readonly` by default) → `constructor` → public methods/getters → cleanup / `[Symbol.dispose]()` → `private` helpers.
- Document exported classes, options/interfaces, and public methods with concise JSDoc; keep inline comments focused on _why_ (protocol quirks, concurrency invariants), not _what_.
- Use explicit error subclasses, cancel all listeners/timers on cleanup (implement `[Symbol.dispose]()` delegating to cleanup on resource-owning classes), call `.unref?.()` on background/backoff/idle timers, and never cache plaintext passwords across reconnects.
- Do not add backwards-compatibility shims or deprecated aliases unless explicitly requested.

## 5. Verification Before Finishing

Always run after changes:

```sh
npm run fix && npm run type-check && npm run check && npm run test:coverage && npm run build
```
Mirror `src/` layout under `tests/` using `*.test.ts` (and `*.integration.test.ts` / `*.real.test.ts` for external/live specs).
