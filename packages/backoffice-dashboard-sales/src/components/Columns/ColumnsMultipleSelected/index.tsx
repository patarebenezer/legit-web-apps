import { Box, Checkbox } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListBrandGroup } from 'src/types'

const columns = (
  selectedFilterIds: IListBrandGroup[],
  onSelectedAll: (_e: any) => void,
  onCheckSelected: (_row: IListBrandGroup, _event: any) => void,
  pageIndex: number,
  pageSize: number,
  brandGroupList: IListBrandGroup[]
): MRT_ColumnDef<IListBrandGroup>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    id: 'action',
    accessorFn: () => null,
    header: 'Action',
    Filter: () => <Checkbox checked={selectedFilterIds.length === brandGroupList.length} onChange={onSelectedAll} />,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Checkbox
          value={row.original.groupBrand}
          checked={
            selectedFilterIds.find((groups: IListBrandGroup) => groups.groupBrand === row.original.groupBrand) !==
            undefined
          }
          onChange={e => onCheckSelected(row.original, e)}
        />
      </Box>
    )
  },
  {
    accessorKey: 'groupBrand',
    header: 'Group',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 300
  }
]

export default columns
