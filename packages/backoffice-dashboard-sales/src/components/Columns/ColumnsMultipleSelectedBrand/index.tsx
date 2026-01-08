import { Box, Checkbox } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListBrand } from 'src/types'

const columns = (
  selectedFilterIds: IListBrand[],
  onSelectedAll: (_e: any) => void,
  onCheckSelected: (_row: IListBrand, _event: any) => void,
  pageIndex: number,
  pageSize: number,
  brandList: IListBrand[]
): MRT_ColumnDef<IListBrand>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    id: 'action',
    accessorFn: () => null,
    header: 'Action',
    Filter: () => <Checkbox checked={selectedFilterIds.length === brandList.length} onChange={onSelectedAll} />,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Checkbox
          value={row.original.brandId}
          checked={
            selectedFilterIds.find((brands: IListBrand) => brands.brandId === row.original.brandId) !== undefined
          }
          onChange={e => onCheckSelected(row.original, e)}
        />
      </Box>
    )
  },
  {
    accessorKey: 'brandName',
    header: 'Menu Brand',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 300
  }
]

export default columns
