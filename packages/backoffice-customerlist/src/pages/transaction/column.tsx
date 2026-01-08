import { MRT_ColumnDef } from 'material-react-table'
import { IListTransaction } from '../../types'
import { Box } from '@mui/material'
import moment from 'moment'
import { CoreUtilsNumbro } from '@backoffice/utils'
import { Commons } from '@backoffice/utils'
import { startCase, camelCase } from 'lodash'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ')
}

const columns = (): MRT_ColumnDef<IListTransaction>[] => [
  {
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={theme => ({
          backgroundColor:
            cell.getValue<string>() === 'COMPLETED'
              ? '#e5f8fe'
              : cell.getValue<string>() === 'FINISH_BY_OUTLET'
              ? '#eefbe5'
              : cell.getValue<string>() === 'WAITING'
              ? '#f3eada'
              : cell.getValue<string>() === 'SUBMITTED'
              ? '#eefbe5'
              : cell.getValue<string>() === 'CANCELLED'
              ? theme.palette.error.main
              : '#FFF',
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'COMPLETED'
              ? '#26c4f6'
              : cell.getValue<string>() === 'FINISH_BY_OUTLET'
              ? '#72e128'
              : cell.getValue<string>() === 'WAITING'
              ? '#fdb528'
              : cell.getValue<string>() === 'SUBMITTED'
              ? '#72e128'
              : '#fff',
          maxWidth: '17ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        })}
      >
        {cell.getValue<string>() ? (
          cell.getValue<string>() === 'FINISH_BY_OUTLET' ? (
            <span>Finished By Outlet</span>
          ) : (
            cell.getValue<string>()
          )
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'COMPLETED', value: 'COMPLETED' },
      { text: 'WAITING', value: 'WAITING' },
      { text: 'SUBMITTED', value: 'SUBMITTED' },
      { text: 'CANCELLED', value: 'CANCELLED' },
      { text: 'Finished By Outlet', value: 'FINISH_BY_OUTLET' }
    ],
    enableSorting: false
  },
  {
    accessorKey: 'orderId',
    accessorFn: row => (row.orderId ? row.orderId : '-'),
    header: 'Order ID',
    Cell: ({ cell }) =>
      cell.getValue<string>() !== '-' ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>,
    enableSorting: false
  },
  {
    accessorKey: 'orderDate',
    header: 'Order Date',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY hh:mm A') : <span>-</span>,
    enableSorting: false
  },
  {
    accessorKey: 'transactionType',
    header: 'Transaction Type',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        cell.getValue<string>().charAt(0).toUpperCase() +
        cell
          .getValue<string>()
          .slice(1)
          .split(/(?=[A-Z])/)
          .join(' ')
      ) : (
        <span>-</span>
      ),
    enableSorting: false
  },
  {
    accessorKey: 'menuId',
    header: 'Menu ID',
    accessorFn: row => (row.menuId ? row.menuId : '-'),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'menuName',
    header: 'Menu Name',
    accessorFn: row => (row.menuName ? row.menuName : '-'),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'quantity',
    header: 'Qty',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'total',
    header: 'Subtotal',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell, row }) => (
      <Box>
        {cell.getValue<string>() ? (
          row?.original?.transactionType !== 'takeAwayEvent' ? (
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Box sx={{ paddingLeft: '37px' }}>Rp.</Box>{' '}
              <span>{CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())}</span>{' '}
            </Box>
          ) : (
            <span>{Commons.numberSeparator(cell.getValue<string>())} Token</span>
          )
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    enableSorting: false
  },
  {
    accessorKey: 'brand',
    header: 'Brand',
    accessorFn: row => (row.brand ? row.brand : '-'),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'outlet',
    header: 'Outlet',
    accessorFn: row => (row.outlet ? row.outlet : '-'),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'paymentType',
    header: 'Payment Type',
    accessorFn: row => (row.paymentType ? row.paymentType : '-'),
    Cell: ({ cell }) =>
      cell.getValue<string>() ? toPascalCase(cell.getValue<string>()).toUpperCase() : <span>-</span>,
    enableSorting: false
  }
]

export default columns
