import type { ToolRow } from "@/types/content";

interface ToolTableProps {
  tools: readonly ToolRow[];
}

export function ToolTable({ tools }: ToolTableProps) {
  return (
    <div tabIndex={0} className="border-line overflow-x-auto rounded-md border">
      <table className="w-full min-w-[44rem] text-left text-sm">
        <caption className="text-muted border-line border-b px-5 py-3 text-left text-xs">
          Ferramentas que transpilam TypeScript
        </caption>
        <thead className="bg-subtle font-mono text-xs">
          <tr>
            <th scope="col" className="px-5 py-3 font-medium">
              Ferramenta
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              Quem faz
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              Escrita em
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              Checa tipos?
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              Onde aparece
            </th>
          </tr>
        </thead>
        <tbody className="divide-line divide-y">
          {tools.map((tool) => (
            <tr key={tool.name} className="bg-surface">
              <th scope="row" className="text-ts px-5 py-3.5 align-top font-mono font-medium">
                {tool.name}
              </th>
              <td className="px-5 py-3.5 align-top">{tool.maker}</td>
              <td className="px-5 py-3.5 align-top">{tool.language}</td>
              <td className="px-5 py-3.5 align-top">
                {tool.checksTypes ? (
                  <span className="text-react font-semibold">Sim</span>
                ) : (
                  <span className="text-muted">Não, só remove</span>
                )}
              </td>
              <td className="text-muted px-5 py-3.5 align-top">{tool.usedBy}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
