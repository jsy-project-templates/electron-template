import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    'main/main': 'src/main/main.ts',
    'preload/preload': 'src/preload/preload.ts'
  },
  outDir: 'dist',
  platform: 'node',
  target: 'node22',
  format: ['cjs'],
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['electron']
})
