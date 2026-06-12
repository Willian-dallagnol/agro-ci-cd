import type { NextConfig } from "next";

/**
 * basePath: quando publicamos em "usuario.github.io/NOME-DO-REPO",
 * a aplicação NÃO fica na raiz do domínio, e sim em "/NOME-DO-REPO".
 * O workflow do GitHub Actions injeta esse valor automaticamente na
 * variável NEXT_PUBLIC_BASE_PATH no momento do build.
 * Em desenvolvimento (npm run dev) a variável fica vazia e tudo
 * funciona normalmente na raiz "/".
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  // Gera um site 100% estático (HTML/CSS/JS) na pasta "out/".
  // É esse modo que o GitHub Pages consegue servir, pois o Pages
  // não roda um servidor Node.
  output: "export",

  // Prefixos de rota e de assets para funcionar no subdiretório do repositório.
  basePath: basePath,
  assetPrefix: basePath,

  // O GitHub Pages serve melhor URLs com barra final (gera /sobre/index.html).
  trailingSlash: true,

  images: {
    // O otimizador de imagens do Next exige um servidor em runtime,
    // que não existe num site estático. Desligamos para o export funcionar.
    unoptimized: true,
  },
};

export default nextConfig;
