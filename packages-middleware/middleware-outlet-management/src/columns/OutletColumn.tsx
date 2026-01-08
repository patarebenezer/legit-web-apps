import { CustomButton } from '@middleware/components';
import { OutletType } from '@middleware/types';
import { Delete, ModeOutlined, VisibilityOutlined } from '@mui/icons-material';
import { Box } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';

const OutletColumn = (
  offset: number,
  canManage: boolean,
  onClickView: (outletId: number) => void,
  onClickEdit: (outletId: number) => void,
  onClickDelete: (outletId: number) => void
): MRT_ColumnDef<OutletType.OutletData>[] => [
  {
    header: 'No',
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
      <Box sx={{ display: 'inline-flex', gap: 2 }}>
        <CustomButton
          variant="outlined"
          color="primary"
          startIcon={<VisibilityOutlined fontSize="small" color="primary" />}
          onClick={() => onClickView(row.original.outletId)}>
          View
        </CustomButton>
        {canManage && (
          <CustomButton
            variant="outlined"
            color="primary"
            startIcon={<ModeOutlined fontSize="small" color="primary" />}
            onClick={() => onClickEdit(row.original.outletId)}>
            Edit
          </CustomButton>
        )}
        {canManage && (
          <CustomButton
            variant="outlined"
            color="error"
            startIcon={<Delete fontSize="small" color="error" />}
            onClick={() => onClickDelete(row.original.outletId)}>
            Delete
          </CustomButton>
        )}
      </Box>
    ),
    muiTableBodyCellProps: { align: 'center' },
    muiTableHeadCellProps: { align: 'center' }
  }
];

export default OutletColumn;
