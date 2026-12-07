'use client';

import type { ApexOptions } from 'apexcharts';
import { BarChart3, Table2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useState } from 'react';
import { focus } from '@/lib/ui';

const ApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

type ViewMode = 'chart' | 'raw';
type MetricMode = 'throughput' | 'latency';

const rawRows: Array<{ label: string; values: [string, string, string, string] }> = [
  { label: 'Average (req/s)', values: ['160,682.06', '155,146.70', '151,089.95', '150,197.97'] },
  { label: 'GET / Ping (req/s)', values: ['226,908.09', '218,530.72', '214,213.33', '206,138.64'] },
  { label: 'GET /id/1 Query (req/s)', values: ['215,244.83', '209,867.93', '207,489.11', '198,390.34'] },
  { label: 'POST /json Body (req/s)', values: ['199,572.14', '191,191.75', '181,664.07', '195,267.95'] },
  { label: 'GET /video Stream (req/s)', values: ['1,003.16', '996.40', '993.29', '994.93'] },
  { label: 'Startup', values: ['51.7 ms', '52.8 ms', '52.2 ms', '55.8 ms'] },
  { label: 'Memory (Before / After)', values: ['30.7 / 58.4 MB', '28.1 / 58.7 MB', '28.9 / 63.2 MB', '51.5 / 70.6 MB'] },
];

const throughputSeries = [
  { name: 'Elysia', data: [160682.06, 226908.09, 215244.83, 199572.14] },
  { name: 'Hono', data: [155146.7, 218530.72, 209867.93, 191191.75] },
  { name: 'H3', data: [151089.95, 214213.33, 207489.11, 181664.07] },
  { name: 'AponiaJS', data: [150197.97, 206138.64, 198390.34, 195267.95] },
];

const latencySeries = [
  { name: 'Elysia', data: [2.2, 2.32, 2.5, 9.96] },
  { name: 'Hono', data: [2.29, 2.38, 2.61, 10.03] },
  { name: 'H3', data: [2.33, 2.41, 2.75, 10.06] },
  { name: 'AponiaJS', data: [2.42, 2.52, 2.56, 10.04] },
];

export function BenchmarkTabsPanel() {
  const [view, setView] = useState<ViewMode>('chart');
  const [metric, setMetric] = useState<MetricMode>('throughput');
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.classList.contains('dark'));
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const palette = useMemo(
    () =>
      isDark
        ? ['#687082', '#4c5263', '#363b48', '#8ec5ff']
        : ['#6c7280', '#9ea4b2', '#cfd3dc', '#1348dc'],
    [isDark],
  );

  const chartOptions = useMemo<ApexOptions>(() => {
    const labelColor = isDark ? '#a8abb5' : '#5c606d';
    const gridColor = isDark ? '#363a46' : '#e1e2e6';
    const isThroughput = metric === 'throughput';

    return {
      chart: {
        type: 'bar',
        toolbar: { show: false },
        background: 'transparent',
        fontFamily: 'var(--font-mono)',
        animations: {
          enabled: !reducedMotion,
          speed: 380,
        },
        parentHeightOffset: 0,
      },
      colors: palette,
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '64%',
          borderRadius: 4,
          borderRadiusApplication: 'end',
        },
      },
      fill: {
        type: 'gradient',
        gradient: {
          shade: isDark ? 'dark' : 'light',
          type: 'vertical',
          shadeIntensity: 0.12,
          opacityFrom: 0.96,
          opacityTo: 0.8,
          stops: [0, 100],
        },
      },
      dataLabels: { enabled: false },
      stroke: {
        show: true,
        width: 2,
        colors: ['transparent'],
      },
      legend: { show: false },
      grid: {
        borderColor: gridColor,
        strokeDashArray: 3,
        xaxis: { lines: { show: false } },
        yaxis: { lines: { show: true } },
        padding: { top: 4, right: 4, bottom: 0, left: 6 },
      },
      xaxis: {
        categories: isThroughput ? ['Average', 'Ping', 'Query', 'Body'] : ['Ping', 'Query', 'Body', 'Video'],
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
          style: {
            colors: labelColor,
            fontSize: '11px',
            fontFamily: 'var(--font-mono)',
          },
        },
      },
      yaxis: {
        labels: {
          style: {
            colors: labelColor,
            fontSize: '11px',
            fontFamily: 'var(--font-mono)',
          },
          formatter: (val) =>
            isThroughput ? `${Math.round(val / 1000)}k` : `${val.toFixed(1)} ms`,
        },
      },
      tooltip: {
        shared: true,
        intersect: false,
        theme: isDark ? 'dark' : 'light',
        style: {
          fontSize: '11px',
          fontFamily: 'var(--font-mono)',
        },
        y: {
          formatter: (val) => {
            if (val == null) return '—';
            return isThroughput
              ? `${val.toLocaleString('en-US', { maximumFractionDigits: 2 })} req/s`
              : `${val.toFixed(2)} ms`;
          },
        },
      },
      states: {
        hover: { filter: { type: 'lighten' } },
        active: { filter: { type: 'none' } },
      },
    };
  }, [isDark, metric, palette, reducedMotion]);

  const tabs: Array<{ id: ViewMode; label: string; icon: typeof BarChart3 }> = [
    { id: 'chart', label: 'Chart', icon: BarChart3 },
    { id: 'raw', label: 'Raw', icon: Table2 },
  ];

  const legendItems = [
    { label: 'Elysia', color: palette[0], emphasis: false },
    { label: 'Hono', color: palette[1], emphasis: false },
    { label: 'H3', color: palette[2], emphasis: false },
    { label: 'AponiaJS', color: palette[3], emphasis: true },
  ];

  return (
    <div className="relative rounded-control border border-rule-strong bg-pop shadow-offset dark:border-night-rule-strong dark:bg-night-panel dark:shadow-night-offset">
      {/* Drafting corner registration ticks */}
      <span aria-hidden="true" className="pointer-events-none absolute -top-0.5 -left-0.5 z-10 size-1 rotate-45 bg-blue-ink/75 dark:bg-night-link/75" />
      <span aria-hidden="true" className="pointer-events-none absolute -top-0.5 -right-0.5 z-10 size-1 rotate-45 bg-blue-ink/75 dark:bg-night-link/75" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-0.5 -left-0.5 z-10 size-1 rotate-45 bg-blue-ink/75 dark:bg-night-link/75" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-0.5 -bottom-0.5 z-10 size-1 rotate-45 bg-blue-ink/75 dark:bg-night-link/75" />

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-4 py-2.5 dark:border-night-rule-strong">
        <p className="font-mono text-[11px] text-muted-copy dark:text-night-copy">
          bombardier --fasthttp · Bun · 500 conns × 10s
        </p>

        <div
          role="tablist"
          aria-label="Benchmark display mode"
          className="inline-flex items-center gap-0.5 rounded-control border border-rule bg-paper p-0.5 font-mono text-xs dark:border-night-rule-strong dark:bg-night"
        >
          {tabs.map(({ id, label, icon: Icon }) => {
            const active = view === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setView(id)}
                className={`${focus} relative inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[3px] px-2.5 text-xs transition-colors ${
                  active
                    ? 'text-title dark:text-night-title'
                    : 'text-muted-copy hover:text-title dark:text-night-copy dark:hover:text-night-title'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="bench-mode-tab"
                    aria-hidden="true"
                    transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-[3px] border border-rule bg-pop shadow-control dark:border-night-rule-strong dark:bg-night-control dark:shadow-none"
                  />
                ) : null}
                <Icon aria-hidden="true" className="relative z-10 size-3.5" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {view === 'chart' ? (
        <div role="tabpanel" aria-label="Benchmark chart" className="px-4 pt-3.5 pb-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1 rounded-control border border-rule bg-sheet p-0.5 font-mono text-[11px] dark:border-night-rule-strong dark:bg-night">
              <button
                type="button"
                onClick={() => setMetric('throughput')}
                className={`${focus} cursor-pointer rounded-[3px] px-2 py-0.5 transition-colors ${
                  metric === 'throughput'
                    ? 'bg-blue-wash font-medium text-blue-text dark:bg-night-blue-wash dark:text-night-blue-text'
                    : 'text-muted-copy hover:text-title dark:text-night-copy dark:hover:text-night-title'
                }`}
              >
                Throughput (req/s)
              </button>
              <button
                type="button"
                onClick={() => setMetric('latency')}
                className={`${focus} cursor-pointer rounded-[3px] px-2 py-0.5 transition-colors ${
                  metric === 'latency'
                    ? 'bg-blue-wash font-medium text-blue-text dark:bg-night-blue-wash dark:text-night-blue-text'
                    : 'text-muted-copy hover:text-title dark:text-night-copy dark:hover:text-night-title'
                }`}
              >
                Avg Latency (ms)
              </button>
            </div>

            <ul className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
              {legendItems.map((item) => (
                <li key={item.label} className="inline-flex items-center gap-1.5 text-muted-copy dark:text-night-copy">
                  <span
                    aria-hidden="true"
                    className="size-2.5 shrink-0 rounded-[2px]"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className={item.emphasis ? 'font-medium text-blue-ink dark:text-night-link' : undefined}>
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="h-[260px] w-full">
            {mounted ? (
              <ApexChart
                type="bar"
                height={260}
                width="100%"
                options={chartOptions}
                series={metric === 'throughput' ? throughputSeries : latencySeries}
              />
            ) : (
              <div className="flex h-full items-center justify-center font-mono text-xs text-muted-copy dark:text-night-copy">
                Loading chart…
              </div>
            )}
          </div>
        </div>
      ) : (
        <div role="tabpanel" aria-label="Raw benchmark table" className="overflow-x-auto px-4 py-2">
          <table className="w-full min-w-[460px] border-collapse text-xs leading-5">
            <thead className="border-b border-rule text-title dark:border-night-rule-strong dark:text-night-title">
              <tr>
                <th scope="col" className="py-2 text-left font-normal">Metric</th>
                <th scope="col" className="py-2 ps-3 text-right font-normal">Elysia</th>
                <th scope="col" className="py-2 ps-3 text-right font-normal">Hono</th>
                <th scope="col" className="py-2 ps-3 text-right font-normal">H3</th>
                <th scope="col" className="py-2 ps-3 text-right font-medium text-blue-ink dark:text-night-link">AponiaJS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule font-mono tabular-nums dark:divide-night-rule-strong">
              {rawRows.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="py-2 text-left font-sans font-normal text-muted-copy dark:text-night-copy">
                    {row.label}
                  </th>
                  <td className="ps-3 text-right">{row.values[0]}</td>
                  <td className="ps-3 text-right">{row.values[1]}</td>
                  <td className="ps-3 text-right">{row.values[2]}</td>
                  <td className="ps-3 text-right font-medium text-title dark:text-night-title">{row.values[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
