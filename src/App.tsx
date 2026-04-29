/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { projects } from './projects';
import { ProjectCard } from './components/ProjectCard';

export default function App() {
  const total = projects.length;
  const inProgress = projects.filter(p => 
    [p.aquisicao, p.conversao, p.retencao].every(s => s.status !== "bloqueado" && s.status !== "aguardando")
  ).length;
  const blocked = projects.filter(p => 
    [p.aquisicao, p.conversao, p.retencao].some(s => s.status === "bloqueado")
  ).length;

  return (
    <div className="root min-h-dvh bg-[var(--bg)] text-[var(--ink-1)]">
      <div className="page max-w-[1300px] mx-auto p-12">
        <header className="header mb-12">
          <p className="eyebrow font-mono uppercase text-[10px] text-[var(--ink-3)] tracking-[0.18em] mb-4">
            Funil de Crescimento · Visão Geral
          </p>
          <h1 className="title text-[6rem] font-light leading-[0.95] tracking-[-0.03em] mb-3">
            Projetos <span className="title-em italic font-light">Ativos</span>
          </h1>
          <p className="subtitle text-[14px] text-[var(--ink-3)] font-light mb-10">
            Status consolidado por estágio: Aquisição → Conversão → Retenção
          </p>
          
          <div className="stats-row flex items-center bg-[var(--surface)] border border-[var(--shell-ring)] rounded-full px-7 py-3 w-fit shadow-md">
            <div className="stat flex flex-col items-center gap-1 px-5">
              <span className="stat-n text-[22px] font-medium">{total}</span>
              <span className="stat-l font-mono text-[10px] text-[var(--ink-3)]">projetos</span>
            </div>
            <div className="stat-sep bg-[var(--sep)] w-[1px] h-8" />
            <div className="stat flex flex-col items-center gap-1 px-5">
              <span className="stat-n text-[22px] font-medium text-green-600">{inProgress}</span>
              <span className="stat-l font-mono text-[10px] text-[var(--ink-3)]">em evolução</span>
            </div>
            <div className="stat-sep bg-[var(--sep)] w-[1px] h-8" />
            <div className="stat flex flex-col items-center gap-1 px-5">
              <span className="stat-n text-[22px] font-medium text-red-600">{blocked}</span>
              <span className="stat-l font-mono text-[10px] text-[var(--ink-3)]">c/ bloqueio</span>
            </div>
          </div>
        </header>

        <main className="board grid grid-cols-12 gap-5">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </main>
      </div>
    </div>
  );
}

