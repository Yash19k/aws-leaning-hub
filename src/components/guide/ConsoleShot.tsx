import { Fragment } from 'react';
import { ChevronRight, Maximize2 } from 'lucide-react';
import { ServiceChip } from '@/components/ui/Badge';
import { consoleShots } from '@/content/console-tour/tour';
import { inline } from '@/lib/markdown';

/** A real AWS Console screenshot with a click path and an explanation for each numbered marker. */
export function ConsoleShot({ id }: { id: string }) {
  const shot = consoleShots.find((s) => s.id === id);
  if (!shot) return null;
  const src = `/console/${shot.id}.webp`;
  return (
    <figure className="not-prose my-6 overflow-hidden rounded-2xl border border-line bg-surface">
      <figcaption className="border-b border-line px-4 py-4 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-lg font-semibold text-ink">{shot.title}</span>
          {shot.serviceSlug && <ServiceChip slug={shot.serviceSlug} link />}
        </div>
        <ol className="mt-2 flex !list-none flex-wrap items-center gap-1 !space-y-0 !pl-0 text-sm text-muted" aria-label="Where to find it in the AWS Console">
          {shot.path.map((p, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
              )}
              <li className="break-all">{p}</li>
            </Fragment>
          ))}
        </ol>
        <p className="mt-3 leading-relaxed text-ink/85">{inline(shot.text)}</p>
      </figcaption>
      <a href={src} target="_blank" rel="noopener noreferrer" className="block" aria-label={`Open full size: ${shot.title}`}>
        <img src={src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" className="h-auto w-full" />
        <span className="flex items-center gap-1.5 border-t border-line px-4 py-2 text-xs font-medium text-muted hover:text-ink sm:px-5">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" /> Open full size
        </span>
      </a>
      {shot.marks.length > 0 && (
        <ol className="grid !list-none gap-3 !space-y-0 border-t border-line !p-4 sm:grid-cols-2 sm:!p-5">
          {shot.marks.map((m, i) => (
            <li key={m.label} className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C2410C] text-sm font-bold text-white">{i + 1}</span>
              <span className="min-w-0 text-[0.95rem] leading-snug">
                <strong className="block font-semibold text-ink">{m.label}</strong>
                <span className="text-muted">{inline(m.text)}</span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </figure>
  );
}
