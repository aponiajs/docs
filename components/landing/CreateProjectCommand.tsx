'use client';

import { Check, Clipboard, TriangleAlert } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { focus, neutral } from '@/lib/ui';

const command = 'bun create aponia my-api';

export function CreateProjectCommand() {
  const [status, setStatus] = useState<'ready' | 'copied' | 'error'>('ready');
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyCommand() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(command);
      setStatus('copied');
      timer.current = window.setTimeout(() => setStatus('ready'), 1800);
    } catch {
      setStatus('error');
    }
  }

  const Icon = status === 'copied' ? Check : status === 'error' ? TriangleAlert : Clipboard;

  return (
    <div className="rounded-control border border-rule-strong bg-sheet p-2 shadow-control dark:border-night-rule-strong dark:bg-night-panel">
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <code className="flex min-w-0 flex-1 items-baseline gap-2 px-1 font-mono text-sm leading-5 text-title max-[359px]:basis-full dark:text-night-title">
          <span aria-hidden="true" className="text-blue-ink dark:text-night-link">$</span><span className="wrap-anywhere">{command}</span>
        </code>
        <button type="button" onClick={copyCommand} aria-label="Copy project creation command" className={`${neutral} ${focus}`}>
          <Icon aria-hidden="true" className="size-3.5" /> Copy
        </button>
      </div>
      <p role="status" className={status === 'ready' ? 'sr-only' : 'px-1 pt-2 text-xs text-muted-copy dark:text-night-copy'}>
        {status === 'copied' ? 'Command copied.' : status === 'error' ? 'Copy failed. Select and copy the command manually.' : ''}
      </p>
    </div>
  );
}
