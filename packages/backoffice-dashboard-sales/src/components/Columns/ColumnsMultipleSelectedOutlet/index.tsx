import { Box, Checkbox } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListOutlet } from 'src/types'

const columns = (
  selectedFilterIds: IListOutlet[],
  onSelectedAll: (_e: any) => void,
  onCheckSelected: (_row: IListOutlet, _event: any) => void,
  pageIndex: number,
  pageSize: number,
  newData: IListOutlet[]
): MRT_ColumnDef<IListOutlet>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    id: 'action',
    accessorFn: () => null,
    header: 'Action',
    Filter: () => <Checkbox checked={selectedFilterIds.length === newData.length} onChange={onSelectedAll} />,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Checkbox
          value={row.original.outletId}
          checked={selectedFilterIds.find((out: IListOutlet) => out.outletId === row.original.outletId) !== undefined}
          onChange={e => onCheckSelected(row.original, e)}
        />
      </Box>
    )
  },
  {
    accessorKey: 'outletName',
    header: 'Outlet',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 300
  }
]

export default columns
