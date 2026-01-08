import { Box } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { startCase, lowerCase, camelCase } from 'lodash'
import { Commons } from '@backoffice/utils'
import { IListTicketHistory } from 'src/types'
import moment from 'moment'

const toTitleCase = (str: any) => {
  return startCase(lowerCase(str))
}

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ').toUpperCase()
}

const columnHistory: MRT_ColumnDef<IListTicketHistory>[] = [
  {
    accessorKey: 'transactionDate',
    header: 'Transaction Date',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YYYY') : <span>-</span>
  },
  {
    accessorKey: 'transactionId',
    header: 'Transaction ID',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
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
    accessorKey: 'ticketName',
    header: 'Ticket Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? <span>{cell.getValue<string>()}</span> : <span>-</span>)
  },
  {
    accessorKey: 'ticketPrice',
    header: 'Price Ticket',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <span>Rp.{Commons.numberSeparator(cell.getValue<string>())}</span> : <span>-</span>
  },
  {
    accessorKey: 'totalTicket',
    header: 'Total Ticket',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <span>{Commons.numberSeparator(cell.getValue<string>())}</span> : <span>-</span>
  },
  {
    accessorKey: 'totalAmount',
    header: 'Total Amount',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <span>Rp.{Commons.numberSeparator(cell.getValue<string>())}</span> : <span>-</span>
  },
  {
    accessorKey: 'paymentName',
    header: 'Payment Name',
    filterFn: 'equals',
    enableColumnFilter: false,
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'SHOPEEPAY', value: 'ShopeePay' },
      { text: 'OVO', value: 'OVO' },
      { text: 'GOPAY', value: 'Gopay' },
      { text: 'BNI VA', value: 'BNI VA' },
      { text: 'BCA VA', value: 'BCA VA' },
      { text: 'MANDIRI VA', value: 'Mandiri VA' },
      { text: 'BRI VA', value: 'BRI VA' },
      { text: 'CREDIT CARD', value: 'Credit Card' },
      { text: 'FOOMA TOKEN', value: 'FOOMA_TOKEN' },
      { text: 'QR', value: 'QR' },
      { text: 'EDC', value: 'EDC' },
      { text: 'BANK TRANSFER', value: 'BANK_TRANSFER' },
      { text: 'QRIS', value: 'QRIS' },
      { text: 'E-WALLET', value: 'E_WALLET' },
      { text: 'CASH', value: 'CASH' }
    ],
    Cell: ({ cell }) => (cell.getValue<string>() ? toPascalCase(cell.getValue<string>()) : <span>-</span>)
  },
  {
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={{
          borderRadius: '16px',
          border:
            cell.getValue<string>() === 'SUCCESS'
              ? '1px solid #72e128'
              : cell.getValue<string>() === 'FAILED'
              ? '1px solid #6D788D'
              : cell.getValue<string>() === 'PAID'
              ? '1px solid #29c5fa'
              : cell.getValue<string>() === 'EXPIRED'
              ? '1px solid #f94e46'
              : '1px solid #FDB528',
          color:
            cell.getValue<string>() === 'SUCCESS'
              ? '#72e128'
              : cell.getValue<string>() === 'FAILED'
              ? '1px solid #6D788D'
              : cell.getValue<string>() === 'PAID'
              ? '#29c5fa'
              : cell.getValue<string>() === 'EXPIRED'
              ? '#f94e46'
              : '#FDB528',
          py: '0.25rem',
          px: '25px',
          width: 'min-content',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        <span>{toTitleCase(cell.getValue<string>())}</span>
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Success', value: 'SUCCESS' },
      { text: 'Failed', value: 'FAILED' },
      { text: 'Waiting', value: 'WAITING' },
      { text: 'Waiting Payment', value: 'WAITING_PAYMENT' },
      { text: 'Cancelled', value: 'CANCELLED' },
      { text: 'Expired', value: 'EXPIRED' },
      { text: 'Booked', value: 'BOOKED' }
    ]
  }
]

export default columnHistory
