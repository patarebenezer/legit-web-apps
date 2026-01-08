import { MRT_ColumnDef } from 'material-react-table'
import moment from 'moment'
import { startCase, lowerCase } from 'lodash'
import { IListTokenHistory } from 'src/types'
import { Box } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const toTitleCase = (str: any) => {
  return startCase(lowerCase(str))
}

const numberSeparator = (number: any) => {
  const formattedNumber = number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return formattedNumber
}

const columns = (): MRT_ColumnDef<IListTokenHistory>[] => [
  {
    accessorKey: 'orderId',
    header: 'Order ID',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorFn: (row: any) => (row.orderDate ? new Date(row.orderDate) : null),
    header: 'Order Date',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD MMMM YYYY HH:mm') : <span>-</span>
  },
  {
    accessorKey: 'eventName',
    header: 'Event Name',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'transactionType',
    header: 'Transaction Type',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? toTitleCase(cell.getValue<string>()) : <span>-</span>)
  },
  {
    accessorKey: 'tokenValue',
    header: 'Total Token',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? numberSeparator(cell.getValue<string>()) : <span>-</span>)
  },
  {
    accessorFn: (row: any) => (row.expiredDate ? new Date(row.expiredDate) : null),
    header: 'Expired Date',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD MMMM YYYY HH:mm') : <span>-</span>
  }
]

export default columns
