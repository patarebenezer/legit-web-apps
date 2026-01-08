import { CustomButton } from '@middleware/components';
import { OutletType } from '@middleware/types';
import { MRT_ColumnDef } from 'material-react-table';

const column = (
  offset: number,
  onClickSetting: (row: OutletType.OutletData) => void
): MRT_ColumnDef<OutletType.OutletData>[] => {
  return [
    {
      header: 'No',
      accessorKey: 'outletId',
      Cell: ({ row }) => row.index + 1 + offset,
      size: 10
    },
    {
      header: 'Outlet Name',
      accessorKey: 'outletName'
    },
    {
      header: 'Brand Name',
      accessorKey: 'brandName'
    },
    {
      header: 'Action',
      Cell: ({ row }) => (
        <CustomButton
          variant="outlined"
          color="primary"
          onClick={() => onClickSetting(row.original)}>
          Setting
        </CustomButton>
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    }
  ];
};

export default column;
