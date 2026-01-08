import { Box } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListInjectVoucher } from '../types'

const columns: MRT_ColumnDef<IListInjectVoucher>[] = [
  {
    accessorKey: 'userName',
    header: 'Customer Name',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorKey: 'memberCode',
    header: 'Member Code',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
