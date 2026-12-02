# Hull documentation

Hull's documentation site uses Next.js and Fumadocs. Hull is still a scaffold, so these pages describe the current code and planned direction, not released features.

## Run locally

From this directory, install dependencies and run the development server:

```sh
bun install
bun run dev
```

Open <http://localhost:3000>. Documentation pages live in `content/docs/` and use Fumadocs MDX.

## Verify changes

```sh
bun run lint
bun run types:check
bun run build
```

See [`AGENTS.md`](AGENTS.md) for Fumadocs references when editing pages or navigation.
