import { OutletType } from '@middleware/types';
import { MRT_ColumnDef } from 'material-react-table';

const MultipleOutletColumn = (
  offset: number
): MRT_ColumnDef<OutletType.OutletByQDSData>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + offset,
    size: 10
  },
  {
    header: 'Outlet Name',
    accessorKey: 'outletName'
  }
];

export default MultipleOutletColumn;
