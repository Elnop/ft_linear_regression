import type { DatasetRowText } from '@/features/dashboard/features/views/types/DatasetPanelTypes.ts';

type DatasetTableRowProps = {
	row: DatasetRowText;
	rank: number;
};

export function DatasetTableRow({ row, rank }: DatasetTableRowProps) {
	return (
		<tr>
			<td>{rank}</td>
			<td className="dataset-km">{row.km}</td>
			<td>{row.price}</td>
			<td className="dataset-estimate">{row.estimate}</td>
			<td>{row.gap}</td>
		</tr>
	);
}
