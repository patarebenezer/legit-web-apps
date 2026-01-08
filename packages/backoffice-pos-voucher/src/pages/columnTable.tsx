import { Box } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListHistory } from '../types'
import moment from 'moment'
import { startCase, camelCase } from 'lodash'

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, '')
}

const columns: MRT_ColumnDef<IListHistory>[] = [
  {
    accessorKey: 'outletName',
    header: 'Nama Outlet',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorKey: 'redemeedAt',
    header: 'Date Time',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm:ss') : <span>-</span>
  },
  {
    accessorKey: 'voucherCode',
    header: 'Voucher Code',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'orderId',
    header: 'Order Id',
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
    header: 'member Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'menuName',
    header: 'Menu',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'status',
    enableColumnFilter: false,
    header: 'Status',
    enableSorting: false,
    Cell: ({ cell }) => (
      <Box
        sx={{
          backgroundColor:
            cell.getValue<string>() === 'REDEEMED'
              ? '#eefbe5'
              : cell.getValue<string>() === 'FAILED'
              ? '#ffeae9'
              : cell.getValue<string>() === 'CLAIMED'
              ? '#eefbe5'
              : '#f3eada',
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'REDEEMED'
              ? '#72e128'
              : cell.getValue<string>() === 'FAILED'
              ? '#ff4d49'
              : cell.getValue<string>() === 'CLAIMED'
              ? '#72e128'
              : '#fdb528',
          maxWidth: '12ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() ? <span>{toPascalCase(cell.getValue<string>())}</span> : <span>-</span>}
      </Box>
    )
  }
]

export default columns
