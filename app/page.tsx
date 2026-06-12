import PipelineStage, {
  type PipelineStageProps,
} from "@/app/components/PipelineStage";

// Fonte de dados estática que alimenta a UI. Em uma app real isso poderia
// vir de uma API; aqui mantemos simples e declarativo.
const STAGES: PipelineStageProps[] = [
  { name: "Lint (ESLint)", status: "success" },
  { name: "Testes (Jest)", status: "success" },
  { name: "Build (Next.js)", status: "success" },
  { name: "Deploy (GitHub Pages)", status: "success" },
];

export default function Home() {
  return (
    <main
      style={{
        maxWidth: "720px",
        margin: "0 auto",
        padding: "4rem 1.5rem",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1 style={{ marginBottom: "0.5rem" }}>AgroControl • CI/CD</h1>
      <p style={{ opacity: 0.75, marginBottom: "2.5rem" }}>
        Aplicação Next.js publicada automaticamente via GitHub Actions a cada
        push na branch <code>main</code>.
      </p>

      <h2 style={{ fontSize: "1rem", marginBottom: "1rem" }}>
        Estágios da pipeline
      </h2>
      <ul style={{ display: "grid", gap: "0.75rem", padding: 0 }}>
        {STAGES.map((stage) => (
          <PipelineStage key={stage.name} {...stage} />
        ))}
      </ul>
    </main>
  );
}
