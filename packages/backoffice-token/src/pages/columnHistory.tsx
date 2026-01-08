import { Box, IconButton, TextField } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListHistory } from '../types'
import { startCase, lowerCase, camelCase } from 'lodash'
import { Commons } from '@backoffice/utils'
import moment from 'moment'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { Close } from '@mui/icons-material'

const toTitleCase = (str: any) => {
  return startCase(lowerCase(str))
}

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ').toUpperCase()
}

const numberSeparator = (number: any) => {
  const formattedNumber = number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return formattedNumber
}

const columnHistory: MRT_ColumnDef<IListHistory>[] = [
  {
    accessorKey: 'transactionDate',
    header: 'Transaction Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YYYY HH:mm:ss') : <span>-</span>,
    Filter: ({ column }) => {
      return (
        <>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <DatePicker
                inputFormat='DD/MM/YYYY'
                onChange={(newValue: any) => {
                  column.setFilterValue(newValue.format('YYYY-MM-DD 00:00:00'))
                }}
                renderInput={params => (
                  <TextField {...params} sx={{ minWidth: '120px' }} variant='standard'></TextField>
                )}
                value={!column.getFilterValue() ? null : column.getFilterValue()}
              />
              <Box>
                <IconButton
                  size='large'
                  onClick={() => {
                    column.setFilterValue('')
                  }}
                >
                  <Close />
                </IconButton>
              </Box>
            </Box>
          </LocalizationProvider>
        </>
      )
    }
  },
  {
    accessorKey: 'transactionType',
    header: 'Transaction Type',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'TOP UP', value: 'TOP_UP' },
      { text: 'REDEEM', value: 'REDEEM' },
      { text: 'REFUND', value: 'REFUND' },
      { text: 'EXPIRED', value: 'EXPIRED' },
      { text: 'FAILED', value: 'FAILED' },
      { text: 'REWARD', value: 'REWARD' },
      { text: 'AR_REWARD', value: 'AR_REWARD' },
      { text: 'REWARD_SCAN_QR', value: 'REWARD_SCAN_QR' }
    ],
    Cell: ({ cell }) => (cell.getValue<string>() ? toPascalCase(cell.getValue<string>()) : <span>-</span>)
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
    accessorKey: 'tokenValue',
    header: 'Token Amount',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <span>{numberSeparator(cell.getValue<string>())}</span> : <span>-</span>
  },
  {
    accessorKey: 'totalAmount',
    header: 'Total Amount',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <span>Rp.{Commons.numberSeparator(cell.getValue<string>())}</span> : <span>-</span>
  },
  {
    accessorKey: 'paymentMethodName',
    header: 'Payment Name',
    filterFn: 'equals',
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
    accessorKey: 'updatedBy',
    header: 'Update By',
    enableColumnFilter: false,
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
      { text: 'Paid', value: 'PAID' },
      { text: 'Failed', value: 'FAILED' },
      { text: 'Waiting', value: 'WAITING' },
      { text: 'Cancelled', value: 'CANCELLED' },
      { text: 'Expired', value: 'EXPIRED' }
    ]
  }
]

export default columnHistory
