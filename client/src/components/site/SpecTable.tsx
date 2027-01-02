type SpecTableProps = {
  headers: string[];
  rows: string[][];
};

export function SpecTable({ headers, rows }: SpecTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm text-gray-300">
        <thead>
          <tr className="border-b border-white/10">
            {headers.map((header) => (
              <th key={header} className="py-3 pr-4 font-semibold text-white">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-white/5 align-top">
              {row.map((cell, index) => (
                <td key={`${row[0]}-${index}`} className={index === 0 ? "py-3 pr-4 font-semibold text-white" : "py-3 pr-4"}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
