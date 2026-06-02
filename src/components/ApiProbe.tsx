'use client'

import { useEffect, useState } from 'react'
import { AlertCircle, Bug, CheckCircle2, ExternalLink, FolderOpen, Loader2, PlugZap } from 'lucide-react'

import { Button } from '#components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#components/ui/card'
import { cn } from '#lib/utils'

type ProbeState =
  | { status: 'loading'; message: string; bridgeAvailable: boolean }
  | { status: 'ready'; version: string; bridgeAvailable: true }
  | { status: 'error'; message: string; bridgeAvailable: boolean }

const initialProbeState: ProbeState = {
  status: 'loading',
  message: 'Checking preload bridge...',
  bridgeAvailable: false
}

export function ApiProbe() {
  const [state, setState] = useState<ProbeState>(initialProbeState)
  const hasBridge = state.bridgeAvailable
  const StatusIcon = state.status === 'ready' ? CheckCircle2 : state.status === 'error' ? AlertCircle : Loader2

  useEffect(() => {
    const api = window.electronAPI

    if (!api) {
      queueMicrotask(() => {
        setState({
          status: 'error',
          message: 'Preload bridge is only available inside Electron.',
          bridgeAvailable: false
        })
      })
      return
    }

    api.app
      .getVersion()
      .then((version) => setState({ status: 'ready', version, bridgeAvailable: true }))
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : 'Unknown preload bridge error'
        setState({ status: 'error', message, bridgeAvailable: true })
      })
  }, [])

  return (
    <Card id="ipc">
      <CardHeader>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'flex size-8 shrink-0 items-center justify-center rounded-md',
              state.status === 'ready' && 'bg-emerald-50 text-emerald-700',
              state.status === 'loading' && 'bg-muted text-muted-foreground',
              state.status === 'error' && 'bg-red-50 text-destructive'
            )}
          >
            <StatusIcon className={cn('size-4', state.status === 'loading' && 'animate-spin')} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <CardTitle>Preload IPC Bridge</CardTitle>
            <CardDescription>Typed renderer access through Electron contextBridge.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="rounded-md border bg-muted/40 px-3 py-2 text-sm">
          {state.status === 'loading' && <p className="text-muted-foreground">{state.message}</p>}
          {state.status === 'ready' && (
            <p>
              Connected to Electron. App version: <code>{state.version}</code>
            </p>
          )}
          {state.status === 'error' && <p className="text-destructive">{state.message}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="secondary"
            disabled={!hasBridge}
            onClick={() => void window.electronAPI?.dialog.openFile()}
          >
            <FolderOpen className="size-4" aria-hidden="true" />
            Open File Dialog
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!hasBridge}
            onClick={() => void window.electronAPI?.window.toggleDevTools()}
          >
            <Bug className="size-4" aria-hidden="true" />
            Toggle DevTools
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!hasBridge}
            onClick={() => void window.electronAPI?.shell.openExternal('https://www.electronjs.org/')}
          >
            <ExternalLink className="size-4" aria-hidden="true" />
            Electron Docs
          </Button>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <PlugZap className="size-3.5" aria-hidden="true" />
          <span>{hasBridge ? 'Renderer bridge is available.' : 'Renderer bridge is waiting for Electron.'}</span>
        </div>
      </CardContent>
    </Card>
  )
}
