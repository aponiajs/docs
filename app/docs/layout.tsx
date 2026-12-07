import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { DocsShell } from '@/components/docs/DocsShell';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      nav={{ enabled: false }}
      tabs={false}
      sidebar={{ enabled: false }}
      slots={{ container: DocsShell }}
    >
      {children}
    </DocsLayout>
  );
}
