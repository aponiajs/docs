import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { sectionHeading, sectionInset, textLink } from '@/lib/ui';
import { CreateProjectCommand } from './CreateProjectCommand';

export function LandingStart() {
  return (
    <section id="start" aria-labelledby="start-title" className={`${sectionInset} grid justify-items-center gap-5 bg-linear-to-b from-blue-wash/30 to-paper py-10 text-center md:py-16 dark:from-night-panel/60 dark:to-night`}>
      <div>
        <h2 id="start-title" className={sectionHeading}>Scaffold a Bun API</h2>
        <p className="mx-auto mt-2 max-w-[46ch] text-pretty">Generate a project with a module, a controller, and a test.</p>
      </div>
      <div className="grid w-full min-w-0 max-w-[24rem] gap-2 text-left">
        <CreateProjectCommand />
        <Link href="/docs" className={`${textLink} inline-flex min-h-8 items-center justify-self-center gap-1.5 text-sm`}>
          Browse the documentation <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}
