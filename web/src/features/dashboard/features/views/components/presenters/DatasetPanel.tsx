import { useTranslation } from 'react-i18next';
import { DatasetTableRow } from '@/features/dashboard/features/views/components/presenters/DatasetTableRow.tsx';
import '@/features/dashboard/features/views/styles/dataset-panel.css';
import type { DatasetRowText } from '@/features/dashboard/features/views/types/DatasetPanelTypes.ts';

type DatasetPanelProps = {
	rows: DatasetRowText[];
};

export function DatasetPanel({ rows }: DatasetPanelProps) {
	const { t } = useTranslation('dashboard');
	return (
		<section className="dataset" aria-label={t('views.datasetLabel')} tabIndex={0}>
			<p className="label dataset-caption">{t('views.datasetCaption', { count: rows.length })}</p>
			<table>
				<thead>
					<tr>
						<th scope="col">#</th>
						<th scope="col">{t('views.column.km')}</th>
						<th scope="col">{t('views.column.price')}</th>
						<th scope="col">{t('views.column.estimate')}</th>
						<th scope="col">{t('views.column.gap')}</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((row, index) => (
						<DatasetTableRow key={row.line} row={row} rank={index + 1} />
					))}
				</tbody>
			</table>
		</section>
	);
}
