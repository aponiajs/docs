import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Card, Cards, type CardProps } from 'fumadocs-ui/components/card';
import { Callout } from 'fumadocs-ui/components/callout';
import { Tab } from 'fumadocs-ui/components/tabs';
import { cn } from '@/lib/cn';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';
import { CodeCompare, CodeCompareSide } from './docs/CodeCompare';
import { SyncedTabs } from './docs/SyncedTabs';
import { Choice, ChoiceCards, CompareMatrix, FrameworkList, Verdict } from './docs/compare';

function DocsCards({ className, ...props }: ComponentProps<typeof Cards>) {
  return <Cards {...props} className={cn('not-prose grid-cols-1 gap-2.5 sm:grid-cols-2', className)} />;
}

function DocsCard({ className, ...props }: CardProps) {
  return <Card {...props} className={cn('h-full rounded-control! border-fd-border bg-fd-card p-3.5 shadow-none transition-[background-color,box-shadow] hover:shadow-offset sm:col-span-1 dark:hover:shadow-night-offset [&>h3]:font-serif [&>h3]:text-base [&>h3]:text-title dark:[&>h3]:text-night-title', className)} />;
}

function DocsCallout({ className, type, ...props }: ComponentProps<typeof Callout>) {
  const warning = type === 'warn' || type === 'warning';
  return <Callout {...props} type={type} className={cn('rounded-control border-fd-border py-3 pr-3 shadow-none', warning && 'bg-warning-surface dark:bg-night-warning-surface', className)} />;
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Card: DocsCard,
    Cards: DocsCards,
    Callout: DocsCallout,
    Tab,
    Tabs: SyncedTabs,
    CodeCompare,
    CodeCompareSide,
    CompareMatrix,
    ChoiceCards,
    Choice,
    FrameworkList,
    Verdict,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
