import { DatasetTableRow } from '@/features/dashboard/features/views/components/presenters/DatasetTableRow.tsx';
import '@/features/dashboard/features/views/styles/dataset-panel.css';
import type { DatasetRow } from '@/features/dashboard/features/views/types/DatasetPanelTypes.ts';

type DatasetPanelProps = {
  rows: DatasetRow[];
};

export function DatasetPanel({ rows }: DatasetPanelProps) {
  return (
    <section className="dataset" aria-label="Dataset" tabIndex={0}>
      <p className="label dataset-caption">data.csv · {rows.length} voitures</p>
      <table>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">km</th>
            <th scope="col">prix (€)</th>
            <th scope="col">estimé (€)</th>
            <th scope="col">écart (€)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <DatasetTableRow key={`${row.km}-${row.price}`} row={row} rank={index + 1} />
          ))}
        </tbody>
      </table>
    </section>
  );
}
