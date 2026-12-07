import { LandingNavigation } from '@/components/landing/LandingNavigation';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { focus, skipLink } from '@/lib/ui';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <div className={`min-h-dvh overflow-x-clip bg-paper text-copy dark:bg-night dark:text-night-copy [&_:is(a,button,summary,select,input):focus-visible]:outline-3 [&_:is(a,button,summary,select,input):focus-visible]:outline-offset-2 [&_:is(a,button,summary,select,input):focus-visible]:outline-blue-ink dark:[&_:is(a,button,summary,select,input):focus-visible]:outline-night-link`}>
      <a href="#main-content" className={`${skipLink} ${focus}`}>Skip to content</a>
      <LandingNavigation />
      {children}
      <LandingFooter />
    </div>
  );
}
