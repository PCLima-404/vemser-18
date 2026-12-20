import type { CodeSample, InfoItem, ToolRow, TranspileExample } from "@/types/content";

export const transpileSteps: readonly InfoItem[] = [
  {
    title: "Leitura",
    description:
      "O código .ts vira uma árvore de sintaxe (AST), que representa cada trecho do arquivo.",
  },
  {
    title: "Checagem de tipos",
    description:
      "O tsc compara os tipos e aponta erros. É uma etapa separada: muitas ferramentas pulam ela para ganhar velocidade.",
  },
  {
    title: "Transformação",
    description:
      "As anotações de tipo são apagadas e a sintaxe é ajustada para a versão de JavaScript definida em target.",
  },
  {
    title: "Emissão",
    description:
      "Sai o arquivo .js, junto com source maps para o navegador mostrar o código original na depuração.",
  },
];

export const transpileExamples: readonly TranspileExample[] = [
  {
    id: "tipos",
    label: "Tipos e interfaces",
    description:
      "Interfaces, aliases e anotações existem só para o editor e o compilador. No JavaScript, simplesmente somem.",
    typescript: {
      filename: "notas.ts",
      code: `interface Aluno {
  nome: string;
  nota: number;
}

type Situacao = "aprovado" | "reprovado";

function situacao(aluno: Aluno, media = 7): Situacao {
  return aluno.nota >= media ? "aprovado" : "reprovado";
}

const turma: Aluno[] = [
  { nome: "Ana", nota: 8.5 },
  { nome: "Caio", nota: 6 },
];

console.log(turma.map((aluno) => situacao(aluno)));`,
    },
    javascript: {
      filename: "notas.js",
      code: `function situacao(aluno, media = 7) {
  return aluno.nota >= media ? "aprovado" : "reprovado";
}
const turma = [
  { nome: "Ana", nota: 8.5 },
  { nome: "Caio", nota: 6 },
];
console.log(turma.map((aluno) => situacao(aluno)));`,
    },
  },
  {
    id: "enum",
    label: "Enum",
    description:
      "Algumas construções do TypeScript têm efeito em tempo de execução. Um enum vira um objeto de verdade no JavaScript.",
    typescript: {
      filename: "status.ts",
      code: `enum Status {
  Ativo,
  Inativo,
}

const atual: Status = Status.Ativo;
console.log(Status[atual]); // "Ativo"`,
    },
    javascript: {
      filename: "status.js",
      code: `var Status;
(function (Status) {
  Status[Status["Ativo"] = 0] = "Ativo";
  Status[Status["Inativo"] = 1] = "Inativo";
})(Status || (Status = {}));
const atual = Status.Ativo;
console.log(Status[atual]); // "Ativo"`,
    },
  },
  {
    id: "target",
    label: "Target antigo",
    description:
      "Com target ES5, recursos novos são reescritos em sintaxe antiga. A arrow function e a template string somem, e até o acento vira código Unicode.",
    typescript: {
      filename: "saudacao.ts",
      code: `const saudar = (nome: string): string => \`Olá, \${nome}!\`;

console.log(saudar("turma"));`,
    },
    javascript: {
      filename: "saudacao.js (target ES5)",
      code: `var saudar = function (nome) { return "Ol\\u00E1, ".concat(nome, "!"); };
console.log(saudar("turma"));`,
    },
  },
];

export const tools: readonly ToolRow[] = [
  {
    name: "tsc",
    maker: "Microsoft",
    language: "Go (desde o TypeScript 7)",
    checksTypes: true,
    usedBy: "Projetos TypeScript em geral; checa tipos no build do Vite e do Next.js",
  },
  {
    name: "SWC",
    maker: "Comunidade (criado por DongYoon Kang)",
    language: "Rust",
    checksTypes: false,
    usedBy: "Next.js, para transformar TS e JSX",
  },
  {
    name: "Oxc",
    maker: "VoidZero (criado por Boshen Chen)",
    language: "Rust",
    checksTypes: false,
    usedBy: "Vite 8, junto com o bundler Rolldown",
  },
  {
    name: "Babel",
    maker: "Comunidade",
    language: "JavaScript",
    checksTypes: false,
    usedBy: "Projetos mais antigos e plugins específicos",
  },
  {
    name: "esbuild",
    maker: "Evan Wallace",
    language: "Go",
    checksTypes: false,
    usedBy: "Vite até a versão 7 e várias ferramentas de build",
  },
];

export const tsconfigSample: CodeSample = {
  filename: "tsconfig.json",
  code: `{
  "compilerOptions": {
    "target": "ES2022",       // versão do JavaScript gerado
    "module": "esnext",       // formato de import/export
    "strict": true,           // checagem de tipos rigorosa
    "jsx": "react-jsx",       // como transformar o JSX
    "noEmit": true            // só checa: o bundler gera o .js
  }
}`,
};

export const keyPoints: readonly InfoItem[] = [
  {
    title: "O navegador não lê TypeScript",
    description:
      "Navegadores executam JavaScript. Por isso todo código .ts ou .tsx precisa ser convertido antes de rodar.",
  },
  {
    title: "Transpilar não é compilar para máquina",
    description:
      "O resultado continua sendo código-fonte legível, em outra linguagem do mesmo nível. Daí o nome transpilação.",
  },
  {
    title: "Tipos não existem em tempo de execução",
    description:
      "Depois da transpilação, nenhuma checagem de tipo acontece. Erros de tipo só aparecem se o tsc rodar antes.",
  },
];
