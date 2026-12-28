// An underlined name that opens a small glass card on hover or focus: who,
// what, when. On touch screens it is a plain link.
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import type { Source } from '@/data/site';

interface Props {
  source: Source;
  label?: string;
}

export function SourceCard({ source, label = source.name }: Props) {
  const external = /^https?:/.test(source.href);
  return (
    <HoverCard openDelay={120} closeDelay={120}>
      <HoverCardTrigger
        className="ink-link"
        href={source.href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {label}
      </HoverCardTrigger>
      <HoverCardContent align="start" sideOffset={8} className="frost w-72 bg-popover p-4 text-sm">
        <p className="font-semibold">{source.name}</p>
        <p className="quiet">{source.role}, {source.dates}</p>
        <p className="mt-2">{source.summary}</p>
      </HoverCardContent>
    </HoverCard>
  );
}
