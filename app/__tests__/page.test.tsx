import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

// Testes de comportamento real da página principal (a "Home").
// Diferente do teste de PipelineStage (que cobre um componente isolado),
// aqui validamos a TELA inteira: título, descrição e a lista de estágios.
describe("Home (página principal)", () => {
  it("renderiza o título principal da aplicação", () => {
    render(<Home />);
    // role 'heading' nível 1 = a tag <h1>. Mais robusto que buscar por texto cru.
    expect(
      screen.getByRole("heading", { level: 1, name: /CI\/CD/i })
    ).toBeInTheDocument();
  });

  it("exibe os quatro estágios da pipeline", () => {
    render(<Home />);
    // A Home monta uma lista a partir de STAGES; esperamos 4 itens renderizados.
    const stages = screen.getAllByTestId("pipeline-stage");
    expect(stages).toHaveLength(4);
  });

  it("lista os estágios esperados de CI/CD (lint, testes, build e deploy)", () => {
    render(<Home />);
    expect(screen.getByText(/Lint/i)).toBeInTheDocument();
    expect(screen.getByText(/Testes/i)).toBeInTheDocument();
    expect(screen.getByText(/Build/i)).toBeInTheDocument();
    expect(screen.getByText(/Deploy/i)).toBeInTheDocument();
  });

  it("marca todos os estágios como concluídos com sucesso", () => {
    render(<Home />);
    const stages = screen.getAllByTestId("pipeline-stage");
    // Cada estágio em STAGES tem status 'success', refletido no data-status.
    stages.forEach((stage) => {
      expect(stage).toHaveAttribute("data-status", "success");
    });
  });
});
