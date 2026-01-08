import { CustomButton, CustomChip } from '@middleware/components';
import { GrabType, PROMO_GRAB_STATUS } from '@middleware/types';
import { Delete, ModeOutlined, VisibilityOutlined } from '@mui/icons-material';
import { Box } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';

const renderStatus = (status: PROMO_GRAB_STATUS) => {
  if (status === PROMO_GRAB_STATUS.ACTIVE) {
    return <CustomChip label="Active" customColor="success" />;
  } else if (status === PROMO_GRAB_STATUS.INACTIVE) {
    return <CustomChip label="Inactive" customColor="error" />;
  }

  return <CustomChip label="Draft" customColor="secondary" />;
};

const PromoGrabColumn = (
  offset: number,
  canManage: boolean,
  onClickView: (promoId: string) => void,
  onClickEdit: (promoId: string) => void,
  onClickDelete: (promoId: string) => void
): MRT_ColumnDef<GrabType.PromoGrabData>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + offset,
    size: 10
  },
  {
    header: 'Promo Name',
    accessorKey: 'promoGroupName'
  },
  {
    header: 'Brand Name',
    accessorKey: 'brandName'
  },
  {
    header: 'Status',
    accessorKey: 'status',
    Cell: ({ row }) => renderStatus(row.original.status),
    muiTableBodyCellProps: { align: 'center' },
    muiTableHeadCellProps: { align: 'center' }
  },
  {
    header: 'Total Outlet',
    accessorKey: 'outletCount'
  },
  {
    header: 'Total Menu Item',
    accessorKey: 'menuCount'
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'inline-flex', gap: 2 }}>
        <CustomButton
          variant="outlined"
          color="primary"
          startIcon={<VisibilityOutlined fontSize="small" color="primary" />}
          onClick={() => onClickView(row.original.promoGroupId)}>
          View
        </CustomButton>
        {canManage && (
          <CustomButton
            variant="outlined"
            color="primary"
            startIcon={<ModeOutlined fontSize="small" color="primary" />}
            onClick={() => onClickEdit(row.original.promoGroupId)}>
            Edit
          </CustomButton>
        )}
        {canManage && (
          <CustomButton
            variant="outlined"
            color="error"
            startIcon={<Delete fontSize="small" color="error" />}
            onClick={() => onClickDelete(row.original.promoGroupId)}>
            Delete
          </CustomButton>
        )}
      </Box>
    ),
    muiTableBodyCellProps: { align: 'center' },
    muiTableHeadCellProps: { align: 'center' }
  }
];

export default PromoGrabColumn;
