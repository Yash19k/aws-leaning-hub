import { Github } from 'lucide-react';
import { ConsoleShot } from '@/components/guide/ConsoleShot';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { NextUp } from '@/components/project/NextUp';
import { SectionNav } from '@/components/project/SectionNav';
import { ButtonLink, ExternalButton } from '@/components/ui/Button';
import { Callout } from '@/components/ui/Callout';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { consoleShots, consoleTour } from '@/content/console-tour/tour';
import { inline } from '@/lib/markdown';
import { usePageMeta } from '@/lib/meta';

const SECTIONS = consoleTour.map((p) => ({ id: p.id, label: p.name }));

export default function ConsoleTour() {
  usePageMeta('AWS Console tour', 'Real AWS Console screenshots of DropVault, Quibble and RepoLedger, with the important settings marked and explained.');
  return (
    <div className="container-page pt-8">
      <Breadcrumbs items={[{ label: 'Console tour' }]} />
      <header className="mb-8 max-w-3xl">
        <p className="eyebrow mb-2">Console tour</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">See the real settings</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Screenshots of three running projects in the AWS Console. Match each orange number on a picture to the
          explanation below it.
        </p>
      </header>
      <Callout type="security" title="Some details are replaced on purpose">
        <p>
          The account number in these pictures, <code>123456789012</code>, is a made-up example, and so are the API and app
          IDs. Do the same before you share a screenshot of your own account.
        </p>
      </Callout>
      <div className="sticky top-16 z-40 mt-8">
        <SectionNav sections={SECTIONS} />
      </div>
      {consoleTour.map((p) => (
        <section key={p.id} id={p.id} className="scroll-mt-32 pt-14">
          <SectionHeading eyebrow="Project" title={p.name}>
            {inline(p.intro)}
          </SectionHeading>
          <div className="max-w-4xl">
            {consoleShots.filter((s) => s.project === p.id).map((s) => (
              <ConsoleShot key={s.id} id={s.id} />
            ))}
            {p.to && <ButtonLink to={p.to} variant="outline">Explore {p.name}</ButtonLink>}
            {p.href && <ExternalButton href={p.href} icon={<Github className="h-4 w-4" />}>{p.name} on GitHub</ExternalButton>}
          </div>
        </section>
      ))}
      <NextUp
        items={[
          { to: '/projects', title: 'Build one yourself', description: 'Follow a guide, then find these same screens in your own account.' },
          { to: '/services', title: 'Look up a service', description: 'What each AWS service is for, in plain words.' },
          { to: '/setup', title: 'New to AWS?', description: 'Set up your account safely before you build.' },
        ]}
      />
    </div>
  );
}
