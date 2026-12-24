interface Row {
  label: string;
  count: number;
  amount: string;
  /** Sets the length of the bar. */
  size: number;
}

interface BarTableProps {
  caption: string;
  /** Names of the columns: what a row is, what is counted and what the amount is. */
  columns: [string, string, string];
  rows: Row[];
}

/** A chart that is also a plain table, so every value can be read without hovering or seeing the bars. */
export function BarTable({ caption, columns, rows }: BarTableProps) {
  const longest = Math.max(...rows.map(({ size }) => size), 1);
  const [name, count, amount] = columns;
  return (
    <table className="w-full">
      <caption className="text-left font-display text-xl font-semibold">{caption}</caption>
      <thead>
        <tr className="border-b text-sm text-muted-foreground">
          <th scope="col" className="pt-3 pb-2 text-left font-normal">
            {name}
          </th>
          <th scope="col" className="pt-3 pb-2 pl-3 text-right font-normal">
            {count}
          </th>
          <th scope="col" className="pt-3 pb-2 pl-3 text-right font-normal">
            {amount}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <th scope="row" className="w-full py-2.5 text-left font-medium">
              {row.label}
              <span aria-hidden="true" className="mt-1.5 block h-2.5 border-l border-input">
                {row.size > 0 && (
                  <span
                    className="block h-full min-w-1 rounded-r-sm bg-primary"
                    style={{ width: `${(row.size / longest) * 100}%` }}
                  />
                )}
              </span>
            </th>
            <td className="py-2.5 pl-3 text-right align-bottom tabular-nums">{row.count}</td>
            <td className="py-2.5 pl-3 text-right align-bottom font-semibold whitespace-nowrap tabular-nums">
              {row.amount}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
