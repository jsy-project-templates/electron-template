# Electron Next Template

A lightweight Electron + Next.js + React + TypeScript template.

## Stack

- Electron desktop shell
- Next.js renderer with static export
- React UI
- TypeScript throughout main, preload, shared contracts, and renderer
- Typed preload IPC bridge
- electron-builder packaging

## Security Defaults

- `nodeIntegration: false`
- `contextIsolation: true`
- No `@electron/remote`
- Renderer code does not import Electron
- Desktop APIs are exposed through `window.electronAPI`
- External URLs are restricted to `http:` and `https:`

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

If Electron binary downloads are slow in your environment, run install with an Electron mirror:

```bash
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ npm install
```

## Project Layout

```text
src/main       Electron main process
src/preload    contextBridge API
src/shared     IPC contracts and shared types
src/app        Next.js App Router application
src/components React renderer components
```

## IPC Pattern

Renderer code calls the typed preload bridge:

```ts
const version = await window.electronAPI.app.getVersion()
```

The preload bridge forwards requests to named IPC channels. The main process owns all Node and Electron capabilities.
