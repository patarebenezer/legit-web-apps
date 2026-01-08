import { GridColumns } from '@mui/x-data-grid';

const columns: GridColumns = [
  {
    flex: 0.1,
    field: 'brandId',
    minWidth: 80,
    headerName: 'ID',
  },
  {
    flex: 0.1,
    field: 'brandGroup',
    minWidth: 80,
    headerName: 'brandGroup',
  },
  {
    flex: 0.1,
    field: 'brandName',
    minWidth: 80,
    headerName: 'brandName',
  },
];

export type DataGridRowType = {
  brandId: number;
  brandGroup: string;
  brandName: string;
};

export default columns;
