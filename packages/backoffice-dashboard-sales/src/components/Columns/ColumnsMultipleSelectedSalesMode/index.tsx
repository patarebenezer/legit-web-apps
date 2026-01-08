import { Box, Checkbox } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListSalesMode } from 'src/types'

const columns = (
  selectedFilterIds: IListSalesMode[],
  onSelectedAll: (_e: any) => void,
  onCheckSelected: (_row: IListSalesMode, _event: any) => void,
  pageIndex: number,
  pageSize: number,
  salesModeList: IListSalesMode[]
): MRT_ColumnDef<IListSalesMode>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    id: 'action',
    accessorFn: () => null,
    header: 'Action',
    Filter: () => <Checkbox checked={selectedFilterIds.length == salesModeList.length} onChange={onSelectedAll} />,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Checkbox
          value={row.original.salesModeId}
          checked={
            selectedFilterIds.find((sales: IListSalesMode) => sales.salesModeId == row.original.salesModeId) !==
            undefined
          }
          onChange={e => onCheckSelected(row.original, e)}
        />
      </Box>
    )
  },
  {
    accessorKey: 'salesModeName',
    header: 'Sales Mode',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 300
  }
]

export default columns
