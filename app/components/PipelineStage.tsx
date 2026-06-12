// Componente de apresentação simples e PURO (sem estado, sem efeitos colaterais):
// recebe props e renderiza. Esse é o tipo de componente mais fácil de testar
// e o mais valorizado em revisão de código por ser previsível.

export type StageStatus = "success" | "running" | "pending";

export interface PipelineStageProps {
  /** Nome do estágio, ex.: "Lint", "Test", "Build", "Deploy". */
  name: string;
  /** Estado atual do estágio. */
  status: StageStatus;
}

const STATUS_LABEL: Record<StageStatus, string> = {
  success: "Concluído",
  running: "Em execução",
  pending: "Aguardando",
};

const STATUS_ICON: Record<StageStatus, string> = {
  success: "✓",
  running: "▶",
  pending: "•",
};

export default function PipelineStage({ name, status }: PipelineStageProps) {
  return (
    <li
      // data-* e role facilitam a seleção do elemento nos testes
      // sem depender de classes de estilo, que mudam com frequência.
      data-testid="pipeline-stage"
      data-status={status}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        padding: "0.75rem 1rem",
        borderRadius: "8px",
        border: "1px solid var(--border, #2a2a2a)",
        listStyle: "none",
      }}
    >
      <span aria-hidden="true">{STATUS_ICON[status]}</span>
      <strong>{name}</strong>
      <span style={{ marginLeft: "auto", opacity: 0.7 }}>
        {STATUS_LABEL[status]}
      </span>
    </li>
  );
}
