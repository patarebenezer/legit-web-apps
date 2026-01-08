import { Box } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListCheckIn } from 'src/types'
import moment from 'moment'
import { Commons } from '@backoffice/utils'

const columnCheckIn: MRT_ColumnDef<IListCheckIn>[] = [
  {
    accessorKey: 'createdAt',
    header: 'Date & Time',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YYYY') : <span>-</span>
  },
  {
    accessorKey: 'memberCode',
    header: 'Member Code',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'memberName',
    header: 'Member Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'totalTicket',
    header: 'Total Ticket',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <span>{Commons.numberSeparator(cell.getValue<string>())}</span> : <span>-</span>
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableColumnFilter: false,
    Cell: ({ cell }) => (
      <Box
        sx={{
          borderRadius: '16px',
          border: cell.getValue<string>() === 'CHECK_IN' ? '1px solid #72e128' : '1px solid #FDB528',
          color: cell.getValue<string>() === 'CHECK_IN' ? '#72e128' : '#fdb528',
          maxWidth: '11ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'CHECK_IN' ? (
          <span>Check-in</span>
        ) : cell.getValue<string>() === 'CHECK_OUT' ? (
          <span>Check-out</span>
        ) : cell.getValue<string>() ? (
          <span>{cell.getValue<string>()}</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    enableSorting: false
  }
]

export default columnCheckIn
