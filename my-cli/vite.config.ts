import { defineConfig } from 'vite';
import { chmod } from 'node:fs/promises';

export default defineConfig(({ mode }) => ({
  build: {
    lib: {
      entry: {
        cli: 'src/cli.js',
      },
      formats: ['es'],
    },
    sourcemap: mode === 'development',
    minify: mode !== 'development',
  },
  plugins: [
    {
      name: 'make-cli-entry-executable',
      async writeBundle(): Promise<void> {
        await chmod('dist/cli.js', 0o755);
      },
    },
  ],
}));
