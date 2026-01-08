import { Box, Checkbox } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListMenuCategory } from 'src/types'

const columns = (
  selectedFilterId: IListMenuCategory[],
  onSelectedAll: (_e: any) => void,
  onCheckSelected: (_row: IListMenuCategory, _event: any) => void,
  pageIndex: number,
  pageSize: number,
  menuCategoryList: IListMenuCategory[]
): MRT_ColumnDef<IListMenuCategory>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    id: 'action',
    accessorFn: () => null,
    header: 'Action',
    Filter: () => <Checkbox checked={selectedFilterId.length == menuCategoryList.length} onChange={onSelectedAll} />,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Checkbox
          value={row.original.menuCategoryId}
          checked={
            selectedFilterId.find(
              (menuCategory: IListMenuCategory) => menuCategory.menuCategoryId == row.original.menuCategoryId
            ) !== undefined
          }
          onChange={e => onCheckSelected(row.original, e)}
        />
      </Box>
    )
  },
  {
    accessorKey: 'menuCategoryName',
    header: 'Menu Category',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    size: 300
  }
]

export default columns
