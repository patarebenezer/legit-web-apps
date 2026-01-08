import { CustomButton } from '@middleware/components';
import { MenuItemType } from '@middleware/types';
import { DeleteOutline } from '@mui/icons-material';
import { MRT_ColumnDef } from 'material-react-table';

const SpecificTimeColumn = (
  onRemoveRow: (idx: number) => void,
  disabled?: boolean
): MRT_ColumnDef<MenuItemType.MenuItemSpecificTime>[] => [
  {
    header: 'Shown at Day',
    accessorKey: 'label'
  },
  {
    header: 'Shown at Time',
    Cell: ({ row }) => `${row.original.startTime} — ${row.original.endTime}`
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <CustomButton
        startIcon={<DeleteOutline color="secondary" />}
        color="secondary"
        onClick={() => onRemoveRow(row.index)}
        disabled={disabled}>
        Delete
      </CustomButton>
    ),
    muiTableBodyCellProps: { align: 'center' },
    muiTableHeadCellProps: { align: 'center' }
  }
];

export default SpecificTimeColumn;
