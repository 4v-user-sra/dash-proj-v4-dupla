import { useState, useRef, useEffect } from 'react';
import { Project } from '../projects';
import { StatusPill, statusConfig } from './StatusPill';
import { StageRow } from './StageRow';
import { ChevronDown } from 'lucide-react';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && cardRef.current) {
        setTimeout(() => cardRef.current?.classList.add('is-visible'), index * 70);
        observer.disconnect();
      }
    }, { threshold: 0.05 });
    
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index]);

  const stages = [
    { label: "Aquisição", data: project.aquisicao },
    { label: "Conversão", data: project.conversao },
    { label: "Retenção", data: project.retencao },
  ];

  return (
    <div ref={cardRef} className="project-card" onClick={() => setIsOpen(!isOpen)}>
      <div className="card-shell">
        <div className="card-core bg-white rounded-[var(--radius-lg)] p-6 transition-all hover:bg-gray-50 h-full">
          <div className="flex items-center gap-2 mb-3">
             <span className="card-segment text-[10px] font-mono text-[var(--ink-3)] uppercase tracking-[0.12em]">
                {project.segment}
             </span>
             <button className={`ml-auto flex items-center justify-center w-6 h-6 rounded-full bg-black/5 text-[var(--ink-3)] transition-transform duration-400 ${isOpen ? 'rotate-180' : ''}`}>
                <ChevronDown size={14} />
             </button>
          </div>
          <h3 className="text-2xl font-normal mb-1 tracking-tight">{project.name}</h3>
          {project.highlight && <p className="text-xs text-[var(--ink-3)] mb-4 font-mono">{project.highlight}</p>}
          
          <div className="flex gap-4">
            {stages.map((stage) => (
              <div key={stage.label} className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{ background: statusConfig[stage.data.status].dot }} />
                <span className="text-[10px] font-mono">{stage.label}</span>
              </div>
            ))}
          </div>

          <div className={`overflow-hidden transition-all duration-600 ${isOpen ? 'max-h-[1000px] mt-4' : 'max-h-0'}`}>
             <div className="border-t border-[var(--sep)] my-4 pt-4">
                {stages.map((stage) => (
                    <StageRow key={stage.label} label={stage.label} stage={stage.data} />
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
