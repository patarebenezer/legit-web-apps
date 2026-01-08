import { MRT_ColumnDef } from 'material-react-table'
import moment from 'moment'
import { IListCoins } from 'src/types'
import { CoreUtilsNumbro } from '@backoffice/utils'
import { Box, TextField } from '@mui/material'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (): MRT_ColumnDef<IListCoins>[] => [
  {
    accessorKey: 'orderId',
    header: 'Order ID',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>,
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorFn: (row: any) => (row.orderDate ? new Date(row.orderDate) : null),
    header: 'Order Date',
    filterFn: 'lessThanOrEqualTo',
    sortingFn: 'datetime',
    id: 'orderDate',
    Filter: ({ column }) => (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          disableFuture
          inputFormat='DD-MM-YYYY'
          onChange={newValue => {
            column.setFilterValue(newValue)
          }}
          renderInput={params => (
            <TextField {...params} helperText={'Filter By Lesss Than'} sx={{ minWidth: '120px' }} variant='standard' />
          )}
          value={column.getFilterValue()}
        />
      </LocalizationProvider>
    ),
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY hh:mm A') : <span>-</span>,
    enableSorting: false
  },
  {
    accessorKey: 'type',
    header: 'Type',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        cell.getValue<string>().charAt(0).toUpperCase() + cell.getValue<string>().slice(1)
      ) : (
        <span>-</span>
      ),
    enableSorting: false
  },
  {
    accessorKey: 'coinName',
    header: 'Program Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'transactionId',
    header: 'Invoice Number',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'totalCoin',
    header: 'Total Coins',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>-</span>}
      </Box>
    ),
    enableSorting: false
  }
]

export default columns
