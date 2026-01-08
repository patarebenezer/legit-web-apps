import { CustomButton } from '@middleware/components';
import { MenuItemType } from '@middleware/types';
import { ContentCopy } from '@mui/icons-material';
import { MRT_ColumnDef } from 'material-react-table';

const MenuItemESBColumn = (
  offset: number,
  onClickCopyMenu: (mmid: string) => void
): MRT_ColumnDef<MenuItemType.MenuItemESBData>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + offset,
    size: 10
  },
  {
    header: 'Menu Item Name',
    accessorKey: 'menuItemName',
    size: 300
  },
  {
    header: 'Menu Item Code',
    accessorKey: 'menuItemCode',
    size: 100
  },
  {
    header: 'Menu ID',
    accessorKey: 'menuItemId',
    size: 100
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <CustomButton
        onClick={() => onClickCopyMenu(row.original.mmId)}
        startIcon={<ContentCopy color="primary" />}
        variant="outlined">
        Copy Menu
      </CustomButton>
    ),
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  }
];

export default MenuItemESBColumn;
