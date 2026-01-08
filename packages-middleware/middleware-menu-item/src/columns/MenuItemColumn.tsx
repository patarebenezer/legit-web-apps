import { CustomButton } from '@middleware/components';
import { MenuItemType } from '@middleware/types';
import { ModeOutlined, VisibilityOutlined } from '@mui/icons-material';
import { Box } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';

const MenuItemColumn = (
  offset: number,
  canManage: boolean,
  onClickView: (id: number) => void,
  onClickEdit: (id: number) => void
): MRT_ColumnDef<MenuItemType.MenuItemData>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + offset,
    size: 10
  },
  {
    header: 'Menu Item Name',
    accessorKey: 'originalMenuItemName',
    size: 300
  },
  {
    header: 'Menu Item Code',
    accessorKey: 'menuItemInternalName',
    Cell: ({ row }) => row.original.menuItemInternalName || '-'
  },
  {
    header: 'Menu Item Id Internal',
    accessorKey: 'menuItemIdInternal'
  },
  {
    header: 'Brand',
    accessorKey: 'brandName'
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'inline-flex', gap: 2 }}>
        <CustomButton
          onClick={() => onClickView(row.original.menuItemId)}
          variant="outlined"
          color="primary"
          startIcon={<VisibilityOutlined fontSize="small" color="primary" />}>
          View
        </CustomButton>
        {canManage && (
          <CustomButton
            onClick={() => onClickEdit(row.original.menuItemId)}
            variant="outlined"
            color="primary"
            startIcon={<ModeOutlined fontSize="small" color="primary" />}>
            Edit
          </CustomButton>
        )}
      </Box>
    ),
    muiTableBodyCellProps: { align: 'center' },
    muiTableHeadCellProps: { align: 'center' }
  }
];

export default MenuItemColumn;
