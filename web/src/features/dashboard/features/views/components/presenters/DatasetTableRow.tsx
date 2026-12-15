import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';
import type { DatasetRow } from '@/features/dashboard/features/views/types/DatasetPanelTypes.ts';

type DatasetTableRowProps = {
  row: DatasetRow;
  rank: number;
};

export function DatasetTableRow({ row, rank }: DatasetTableRowProps) {
  return (
    <tr>
      <td>{rank}</td>
      <td className="dataset-km">{formatNumber(row.km)}</td>
      <td>{formatNumber(row.price)}</td>
      <td className="dataset-estimate">{formatNumber(row.estimate)}</td>
      <td>{formatNumber(row.estimate === null ? null : row.price - row.estimate)}</td>
    </tr>
  );
}
