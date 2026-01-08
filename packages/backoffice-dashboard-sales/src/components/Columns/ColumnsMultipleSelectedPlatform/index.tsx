import { Box, Checkbox } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListPlatform } from 'src/types'

const columns = (
  selectedFilterIds: IListPlatform[],
  onSelectedAll: (_e: any) => void,
  onCheckSelected: (_row: IListPlatform, _event: any) => void,
  pageIndex: number,
  pageSize: number,
  platformList: IListPlatform[]
): MRT_ColumnDef<IListPlatform>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    id: 'action',
    accessorFn: () => null,
    header: 'Action',
    Filter: () => <Checkbox checked={selectedFilterIds.length == platformList.length} onChange={onSelectedAll} />,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Checkbox
          value={row.original.platform}
          checked={
            selectedFilterIds.find((plafs: IListPlatform) => plafs.platform == row.original.platform) !== undefined
          }
          onChange={e => onCheckSelected(row.original, e)}
        />
      </Box>
    )
  },
  {
    accessorKey: 'platform',
    header: 'Platform',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 300
  }
]

export default columns
