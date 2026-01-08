import { MRT_ColumnDef } from 'material-react-table'
import { IListNotification } from '../types'
import { Box } from '@mui/material'
import { styled } from '@mui/material/styles'
import moment from 'moment'
import { startCase, camelCase, lowerCase } from 'lodash'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const ImgStyled = styled('img')(({ theme }) => ({
  width: 34,
  height: 34,
  marginRight: theme.spacing(2),
  // marginTop: theme.spacing(-6),
  borderRadius: 17
}))

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ')
}

const toTitleCase = (str: any) => {
  return startCase(lowerCase(str))
}

const statusColor = [
  { status: 'DRAFT', color: '#fdb528' },
  { status: 'SENT', color: '#72e128' },
  { status: 'ACTIVE', color: '#72e128' },
  { status: 'SCHEDULE', color: '#26c4f6' }
]

const columns = (onClickNotificationDetail: (_row: IListNotification) => void): MRT_ColumnDef<IListNotification>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box
        sx={theme => ({
          backgroundColor: theme.palette.primary.main,
          borderRadius: '16px',
          color: '#fff',
          maxWidth: '12ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center',
          cursor: 'pointer'
        })}
        onClick={() => {
          onClickNotificationDetail(row.original)
        }}
      >
        View
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={{
          borderRadius: '16px',
          border: `1px solid ${statusColor.find(e => e.status === cell.getValue<string>())?.color}`,
          color: statusColor.find(e => e.status === cell.getValue<string>())?.color,
          py: '0.25rem',
          px: '25px',
          width: 'min-content',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() ? toTitleCase(cell.getValue<string>()) : <span>-</span>}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Draft', value: 'DRAFT' },
      { text: 'Active', value: 'ACTIVE' },
      { text: 'Sent', value: 'SENT' },
      { text: 'Schedule', value: 'SCHEDULE' }
    ],
    enableSorting: false
  },
  {
    accessorKey: 'id',
    header: 'Content ID',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>,
    enableSorting: false
  },
  {
    accessorKey: 'contentName',
    header: 'Content Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'customerGroup',
    header: 'Customer Group',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'type',
    header: 'Type',
    Cell: ({ cell }) => (cell.getValue<string>() ? toPascalCase(cell.getValue<string>()) : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'schedule',
    header: 'Schedule',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm A') : <span>-</span>,
    enableSorting: false
  }
]

export default columns
