import { CustomButton } from '@middleware/components';
import { MenuTemplateType } from '@middleware/types';
import { Delete, ModeOutlined, PriceChange } from '@mui/icons-material';
import { Box } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';

const MenuTemplateColumn = (
  offset: number,
  canManage: boolean,
  onClickMapping: (id: string) => void,
  onClickPricing: (id: string) => void
): MRT_ColumnDef<MenuTemplateType.MenuTemplateData>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + offset,
    size: 10
  },
  {
    header: 'Menu Template Name',
    accessorKey: 'menuTemplateName',
    Cell: ({ row }) => (
      <Box sx={{ whiteSpace: 'nowrap' }}>{row.original.menuTemplateName}</Box>
    )
  },
  {
    header: 'Brand',
    accessorKey: 'brandName'
  },
  {
    header: 'Outlet Count',
    accessorKey: 'outletCount'
  },
  {
    header: 'Action',
    Cell: ({ row }) =>
      canManage && (
        <Box sx={{ display: 'inline-flex', gap: 2 }}>
          <CustomButton
            variant="outlined"
            color="primary"
            startIcon={<ModeOutlined fontSize="small" color="primary" />}
            onClick={() => onClickMapping(row.original.menuTemplateId)}>
            Edit Mapping
          </CustomButton>
          <CustomButton
            variant="outlined"
            color="primary"
            startIcon={<PriceChange fontSize="small" color="primary" />}
            onClick={() => onClickPricing(row.original.menuTemplateId)}>
            Edit Prices
          </CustomButton>
          <CustomButton
            variant="outlined"
            color="secondary"
            startIcon={<Delete fontSize="small" color="secondary" />}
            onClick={() => {
              // not implemented yet
            }}
            disabled>
            Delete
          </CustomButton>
        </Box>
      ),
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  }
];

export default MenuTemplateColumn;
