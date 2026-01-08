import { Badge } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'

import { styled } from '@mui/material/styles'
import moment from 'moment'

import { Description } from '@mui/icons-material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const BadgeContentErrorSpan = styled('span')(({ theme }) => ({
  width: 5,
  height: 5,
  borderRadius: '50%',
  backgroundColor: theme.palette.error.main,
  boxShadow: `0 0 0 2px ${theme.palette.background.paper}`
}))

const columns = (showNotes: (_row: any) => void, params: any): MRT_ColumnDef<any>[] => [
  {
    header: 'No',
    Cell: ({ row }) => <>{row.index + 1}</>,
    enableColumnFilter: false,
    size: 10
  },
  {
    accessorKey: 'approver_name',
    header: 'Nama',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'approver_position',
    header: 'Title',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'approver_email',
    header: 'Email',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 120
    // enableColumnFilter: false
  },
  {
    accessorKey: 'rfq_action_description',
    header: 'Status',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'rfq_action_date',
    header: 'Time of approval',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY hh:mm:ss') : <span>-</span>,
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'notes',
    header: 'NOTES',
    Cell: ({ cell, row }) => (
      <Badge
        overlap='circular'
        onClick={() => {
          cell.getValue<string>() !== '' && showNotes(row.original)
        }}
        sx={{ cursor: 'pointer' }}
        badgeContent={cell.getValue<string>() && <BadgeContentErrorSpan />}
      >
        <Description />
      </Badge>
    ),
    size: 50
  }
]

export default columns
