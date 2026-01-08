import { CustomButton } from '@middleware/components';
import { UsersType } from '@middleware/types';
import { Delete, ModeOutlined } from '@mui/icons-material';
import { Box } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';

const column = (
  offset: number,
  canManage: boolean,
  onClickEdit: (data: UsersType.UserBackofficeData) => void,
  onClickDelete: (data: UsersType.UserBackofficeData) => void
): MRT_ColumnDef<UsersType.UserBackofficeData>[] => [
  {
    header: 'No',
    accessorKey: 'id',
    Cell: ({ row }) => row.index + 1 + offset,
    size: 10
  },
  {
    header: 'Username',
    accessorKey: 'username'
  },
  {
    header: 'User Full Name',
    accessorKey: 'userFullName'
  },
  {
    header: 'Role Name',
    accessorKey: 'roleName'
  },
  {
    header: 'Action',
    Cell: ({ row }) =>
      canManage && (
        <Box sx={{ display: 'inline-flex', gap: 2 }}>
          <CustomButton
            onClick={() => onClickEdit(row.original)}
            variant="outlined"
            color="primary"
            startIcon={<ModeOutlined fontSize="small" color="primary" />}>
            Edit
          </CustomButton>
          <CustomButton
            onClick={() => onClickDelete(row.original)}
            variant="outlined"
            color="error"
            startIcon={<Delete fontSize="small" color="error" />}>
            Delete
          </CustomButton>
        </Box>
      ),
    muiTableBodyCellProps: { align: 'center' },
    muiTableHeadCellProps: { align: 'center' }
  }
];

export default column;
