import { CustomButton } from '@middleware/components';
import { MenuCategoryType } from '@middleware/types';
import { ModeOutlined } from '@mui/icons-material';
import { MRT_ColumnDef } from 'material-react-table';

const ColumMenuCategory = (
  offset: number,
  canManage: boolean,
  onClickEdit: (id: number) => void
): MRT_ColumnDef<MenuCategoryType.MenuCategoryData>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + offset,
    size: 10
  },
  {
    header: 'Brand Name',
    accessorKey: 'brandName'
  },
  {
    header: 'Menu Category Name',
    accessorKey: 'name'
  },
  {
    header: 'Menu Category Code',
    accessorKey: 'code'
  },
  {
    header: 'Menu Item',
    accessorKey: 'totalItem'
  },
  {
    header: 'Action',
    Cell: ({ row }) =>
      canManage && (
        <CustomButton
          onClick={() => onClickEdit(row.original.id)}
          variant="outlined"
          color="primary"
          startIcon={<ModeOutlined fontSize="small" color="primary" />}>
          Edit
        </CustomButton>
      ),
    muiTableBodyCellProps: { align: 'center' },
    muiTableHeadCellProps: { align: 'center' }
  }
];

export default ColumMenuCategory;
