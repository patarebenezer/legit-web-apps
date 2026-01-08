import { CustomButton } from '@middleware/components';
import { RolesType } from '@middleware/types';
import { ModeOutlined } from '@mui/icons-material';
import { MRT_ColumnDef } from 'material-react-table';

const column = (
  offset: number,
  canMange: boolean,
  onClickEdit: (id: string) => void
): MRT_ColumnDef<RolesType.RoleData>[] => [
  {
    header: 'No',
    accessorKey: 'id',
    Cell: ({ row }) => row.index + 1 + offset,
    size: 10
  },
  {
    header: 'Role Name',
    accessorKey: 'name'
  },
  {
    header: 'Action',
    Cell: ({ row }) =>
      canMange && (
        <CustomButton
          onClick={() => onClickEdit(row.original.id)}
          variant="outlined"
          color="primary"
          startIcon={<ModeOutlined fontSize="small" color="primary" />}>
          Edit
        </CustomButton>
      ),
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    size: 10,
    maxSize: 10
  }
];

export default column;
