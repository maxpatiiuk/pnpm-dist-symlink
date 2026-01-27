# pnpm warns if monorepo package's bin is not built yet

In a monorepo, a package may declare `"bin": "dist/cli.js"`.

Such bin script is produced by the build. Until the package is build, the bin doesn't exist.

During `pnpm install` on a clean monorepo, pnpm warns about this:

```sh
 WARN  Failed to create bin at /Users/mak13180/s/e/pnpm-dist-symlink/node_modules/.bin/my-cli. ENOENT: no such file or directory, open '/Users/mak13180/s/e/pnpm-dist-symlink/my-cli/dist/cli.js'
 WARN  Failed to create bin at /Users/mak13180/s/e/pnpm-dist-symlink/node_modules/.bin/my-cli. ENOENT: no such file or directory, open '/Users/mak13180/s/e/pnpm-dist-symlink/node_modules/my-cli/dist/cli.js'
```

This pattern works in Yarn without a warning.

## Reproduction

1. Clone this repository

   ```sh
   git clone https://github.com/maxpatiiuk/pnpm-dist-symlink
   cd pnpm-dist-symlink
   ```

2. Run `pnpm install` and see the warning

3. Run `cd my-cli && pnpm vite build`. After that `pnpm install` no longer warns.

---

I also tried https://pnpm.io/settings#prefersymlinkedexecutables, but same warning persists.
