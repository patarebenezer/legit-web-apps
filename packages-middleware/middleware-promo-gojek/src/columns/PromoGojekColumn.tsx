import { CustomButton, CustomChip } from '@middleware/components';
import { GojekType, PROMO_GOJEK_STATUS } from '@middleware/types';
import { Delete, ModeOutlined, VisibilityOutlined } from '@mui/icons-material';
import { Box } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';

const renderStatus = (status: PROMO_GOJEK_STATUS) => {
  if (status === PROMO_GOJEK_STATUS.ACTIVE) {
    return <CustomChip label="Active" customColor="success" />;
  } else if (status === PROMO_GOJEK_STATUS.INACTIVE) {
    return <CustomChip label="Inactive" customColor="error" />;
  }

  return <CustomChip label="Draft" customColor="secondary" />;
};

const PromoGojekColumn = (
  offset: number,
  canManage: boolean,
  onClickView: (promoId: string) => void,
  onClickEdit: (promoId: string) => void,
  onClickDelete: (promoId: string) => void
): MRT_ColumnDef<GojekType.PromoGojekData>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + offset,
    size: 10
  },
  {
    header: 'Promo Name',
    accessorKey: 'promoName'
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
    accessorKey: 'totalBranch'
  },
  {
    header: 'Total Menu Item',
    accessorKey: 'totalMenuItems'
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'inline-flex', gap: 2 }}>
        <CustomButton
          variant="outlined"
          color="primary"
          startIcon={<VisibilityOutlined fontSize="small" color="primary" />}
          onClick={() => onClickView(row.original.promoId)}>
          View
        </CustomButton>
        {canManage && (
          <CustomButton
            variant="outlined"
            color="primary"
            startIcon={<ModeOutlined fontSize="small" color="primary" />}
            onClick={() => onClickEdit(row.original.promoId)}>
            Edit
          </CustomButton>
        )}
        {canManage && (
          <CustomButton
            variant="outlined"
            color="error"
            startIcon={<Delete fontSize="small" color="error" />}
            onClick={() => onClickDelete(row.original.promoId)}>
            Delete
          </CustomButton>
        )}
      </Box>
    ),
    muiTableBodyCellProps: { align: 'center' },
    muiTableHeadCellProps: { align: 'center' }
  }
];

export default PromoGojekColumn;
