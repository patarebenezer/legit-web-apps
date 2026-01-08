import { MRT_ColumnDef, MRT_Row } from 'material-react-table'
import { IListSalesRecap } from '../types'
import { Box, Theme } from '@mui/material'
import dayjs from 'dayjs'
import { Commons } from '@backoffice/utils'
/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const statusList = [
  { text: 'Selesai', value: 'COMPLETED' },
  { text: 'Dalam Proses', value: 'CREATED' },
  { text: 'Batal', value: 'CANCELLED' },
  { text: 'Siap Diambil', value: 'READY' }
]

function convertStatusToDisplay(status: string) {
  switch (status) {
    case 'COMPLETED':
      return 'Selesai'
    case 'CANCELLED':
      return 'Batal'
    case 'READY':
      return 'Siap Diambil'
    case 'CREATED':
      return 'Dalam Proses'
    default:
      return status
  }
}

const getBackgroundColor = (theme: Theme, status?: string | null) => {
  switch (status) {
    case 'COMPLETED':
      return '#e5f8fe'
    case 'READY':
      return '#eefbe5'
    case 'WAITING':
      return '#f3eada'
    case 'CREATED':
      return '#eefbe5'
    case 'CANCELLED':
      return theme.palette.error.main
    default:
      return theme.palette.secondary.light
  }
}

const getColor = (status?: string | null) => {
  switch (status) {
    case 'COMPLETED':
      return '#26c4f6'
    case 'READY':
      return '#72e128'
    case 'WAITING':
      return '#fdb528'
    case 'CREATED':
      return '#72e128'
    default:
      return '#fff'
  }
}

const columns = (
  handleModalDetailSalesRecap: (_row: MRT_Row<IListSalesRecap>) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IListSalesRecap>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 20
  },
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
          handleModalDetailSalesRecap(row)
        }}
      >
        View Details
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'status',
    header: 'Status',
    filterVariant: 'select',
    filterFn: 'equals',
    filterSelectOptions: statusList,
    Cell: ({ cell }) => (
      <Box
        sx={theme => ({
          backgroundColor: getBackgroundColor(theme, cell.getValue<string>()),
          borderRadius: '16px',
          color: getColor(cell.getValue<string>()),
          maxWidth: '17ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        })}
      >
        {convertStatusToDisplay(cell.getValue<string>())}
      </Box>
    )
  },
  {
    accessorKey: 'queueNumber',
    header: 'QUEUE NUMBER',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'ORDER NUMBER',
    accessorKey: 'orderNumber',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'BILL NUMBER',
    accessorKey: 'billNumber',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'TABLE NUMBER',
    accessorKey: 'tableNumber',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'brand',
    header: 'BRAND',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'outlet',
    header: 'OUTLET',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'salesDate',
    header: 'SALES DATE',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? dayjs(cell.getValue<string>(), 'YYYY-MM-DD').format('DD-MM-YYYY') : <span>-</span>
  },
  {
    accessorKey: 'createdDateTime',
    header: 'CREATE DATE TIME',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'readyToPickupDateTime',
    header: 'READY TO PICK UP',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'completedDateTime',
    header: 'COMPLETED DATE TIME',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'receivedDateTime',
    header: 'RECEIVED TIME',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'cancelledDateTime',
    header: 'CANCELLED TIME',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'CUSTOMER CODE',
    accessorKey: 'customerCode',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'CUSTOMER NAME',
    accessorKey: 'customerName',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'mobileNumber',
    header: 'MOBILE NUMBER',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'email',
    header: 'EMAIL',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'salesMode',
    header: 'SALES MODE',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'platform',
    header: 'PLATFORM',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'token',
    header: 'CURRENCY',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() + ' Token' : <span>Rupiah</span>)
  },
  {
    header: 'SUBTOTAL TOKEN',
    accessorKey: 'subTotal',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? Commons.numberSeparator(Number(cell.getValue<string>() || 0)) : <span>-</span>
  },
  {
    header: 'SUBTOTAL RUPIAH',
    accessorKey: 'idrSubTotal',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        `Rp ${Commons.numberSeparator(Number(cell.getValue<string>() || 0))}`
      ) : (
        <span>Rp 0</span>
      )
  },
  {
    header: 'TOTAL AMOUNT TOKEN',
    accessorKey: 'totalAmount',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? Commons.numberSeparator(Number(cell.getValue<string>() || 0)) : <span>-</span>
  },
  {
    header: 'TOTAL AMOUNT RUPIAH',
    accessorKey: 'idrTotalAmount',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        `Rp ${Commons.numberSeparator(Number(cell.getValue<string>() || 0))}`
      ) : (
        <span>Rp 0</span>
      )
  },
  {
    header: 'PAYMENT METHOD',
    accessorKey: 'paymentMethod',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'POS USER',
    accessorKey: 'posUser',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
