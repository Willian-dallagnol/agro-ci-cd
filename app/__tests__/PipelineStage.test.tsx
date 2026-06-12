import { render, screen } from "@testing-library/react";
import PipelineStage from "@/app/components/PipelineStage";

// describe agrupa testes relacionados ao mesmo "sujeito".
describe("PipelineStage", () => {
  // Cada it() é um cenário verificável e independente.
  it("renderiza o nome do estágio recebido por prop", () => {
    render(<PipelineStage name="Build" status="pending" />);
    // getByText falha o teste se o texto não existir na tela.
    expect(screen.getByText("Build")).toBeInTheDocument();
  });

  it('mostra o rótulo "Concluído" quando o status é success', () => {
    render(<PipelineStage name="Lint" status="success" />);
    expect(screen.getByText("Concluído")).toBeInTheDocument();
  });

  it("expõe o status atual no atributo data-status (útil para estilos/QA)", () => {
    render(<PipelineStage name="Deploy" status="running" />);
    const stage = screen.getByTestId("pipeline-stage");
    expect(stage).toHaveAttribute("data-status", "running");
  });
});
