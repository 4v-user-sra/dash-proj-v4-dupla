import { CheckCircle, Clock, MinusCircle, AlertTriangle } from 'lucide-react';

interface StatusPillProps {
  status: "ok" | "andamento" | "bloqueado" | "aguardando";
}

export const statusConfig = {
  ok: { label: "OK", color: "#166534", bg: "#f0fdf4", border: "#86efac", dot: "#22c55e", Icon: CheckCircle },
  andamento: { label: "Andamento", color: "#854d0e", bg: "#fefce8", border: "#fde047", dot: "#eab308", Icon: Clock },
  bloqueado: { label: "Bloqueado", color: "#991b1b", bg: "#fff1f2", border: "#fca5a5", dot: "#ef4444", Icon: AlertTriangle },
  aguardando: { label: "Aguardando", color: "#374151", bg: "#f9fafb", border: "#d1d5db", dot: "#9ca3af", Icon: MinusCircle },
};

export function StatusPill({ status }: StatusPillProps) {
  const config = statusConfig[status];
  const Icon = config.Icon;
  
  return (
    <span 
      className="status-pill" 
      style={{ background: config.bg, color: config.color, border: `1px solid ${config.border}` }}
    >
      {status === "andamento" ? (
        <span className="pulse-wrap">
          <span className="pulse-ring" style={{ background: config.dot }} />
          <span className="pulse-core" style={{ background: config.dot }} />
        </span>
      ) : (
        <Icon size={10} strokeWidth={3} />
      )}
      {config.label}
    </span>
  );
}
