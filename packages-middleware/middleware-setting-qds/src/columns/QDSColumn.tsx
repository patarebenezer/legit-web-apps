import { CustomButton } from '@middleware/components';
import { QDSSettingType } from '@middleware/types';
import { Delete, ModeOutlined, VisibilityOutlined } from '@mui/icons-material';
import { Box, Link } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';

const QDSColumn = (
  offset: number,
  canManage: boolean,
  onClickView: (id: string) => void,
  onClickEdit: (id: string) => void,
  onClickDelete: (id: string) => void,
  onClickMultipleOutlet: (id: string) => void
): MRT_ColumnDef<QDSSettingType.BannerQDSData>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + offset,
    size: 10
  },
  {
    header: 'Banner Name',
    accessorKey: 'bannerName'
  },
  {
    header: 'Outlet Name',
    accessorKey: 'outletName',
    Cell: ({ row }) => {
      if (row.original.outletCount > 1) {
        return (
          <Link
            sx={{ '&:hover': { cursor: 'pointer' } }}
            onClick={() => onClickMultipleOutlet(row.original.id)}>
            {row.original.outletName}
          </Link>
        );
      }

      return row.original.outletName;
    }
  },
  {
    header: 'Start Date',
    accessorKey: 'startDate'
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'inline-flex', gap: 2 }}>
        <CustomButton
          variant="outlined"
          color="primary"
          startIcon={<VisibilityOutlined fontSize="small" color="primary" />}
          onClick={() => onClickView(row.original.id)}>
          View
        </CustomButton>
        {canManage && (
          <CustomButton
            variant="outlined"
            color="primary"
            startIcon={<ModeOutlined fontSize="small" color="primary" />}
            onClick={() => onClickEdit(row.original.id)}>
            Edit
          </CustomButton>
        )}
        {canManage && (
          <CustomButton
            variant="outlined"
            color="error"
            startIcon={<Delete fontSize="small" color="error" />}
            onClick={() => onClickDelete(row.original.id)}>
            Delete
          </CustomButton>
        )}
      </Box>
    ),
    muiTableBodyCellProps: { align: 'center' },
    muiTableHeadCellProps: { align: 'center' }
  }
];

export default QDSColumn;
