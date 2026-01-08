import { Box, Checkbox } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListCustomerCoupon } from '../types'

const columns: MRT_ColumnDef<IListCustomerCoupon>[] = [
  {
    accessorKey: 'checked',
    header: '',
    enableColumnFilter: false,
    size: 10,
    Cell: ({ cell }) => <Checkbox checked={cell.getValue<boolean>()} inputProps={{ 'aria-label': 'controlled' }} />
  },
  {
    accessorKey: 'memberName',
    header: 'Customer Name',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorKey: 'memberCode',
    header: 'Member Code',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'couponCode',
    header: 'Coupon Code',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
