import { Stage } from '../projects';
import { StatusPill } from './StatusPill';

export function StageRow({ label, stage }: { label: string; stage: Stage }) {
  return (
    <div className="stage-row">
      <div className="stage-header flex justify-between items-center mb-1">
        <span className="stage-label font-mono uppercase text-[10px] font-medium text-[var(--ink-2)] tracking-[0.12em]">
          {label}
        </span>
        <StatusPill status={stage.status} />
      </div>
      <ul className="list-none space-y-1">
        {stage.notes.map((note, idx) => (
          <li key={idx} className="text-[var(--ink-3)] pl-4 text-xs leading-relaxed relative before:content-['→'] before:opacity-30 before:absolute before:left-0">
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}
