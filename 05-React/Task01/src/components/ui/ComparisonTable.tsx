import type { Comparison } from "@/types/content";

interface ComparisonTableProps {
  comparison: Comparison;
}

export function ComparisonTable({ comparison }: ComparisonTableProps) {
  const [first, second] = comparison.columns;

  return (
    <div tabIndex={0} className="border-line overflow-x-auto rounded-md border">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <caption className="text-muted border-line border-b px-5 py-3 text-left text-xs">
          {comparison.caption}
        </caption>
        <thead className="bg-subtle font-mono text-xs">
          <tr>
            <th scope="col" className="w-44 px-5 py-3 font-medium">
              <span className="sr-only">Aspecto</span>
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              {first}
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              {second}
            </th>
          </tr>
        </thead>
        <tbody className="divide-line divide-y">
          {comparison.rows.map((row) => (
            <tr key={row.aspect} className="bg-surface">
              <th scope="row" className="text-muted px-5 py-3.5 align-top font-medium">
                {row.aspect}
              </th>
              <td className="px-5 py-3.5 align-top">{row.values[0]}</td>
              <td className="px-5 py-3.5 align-top">{row.values[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
