import { MRT_ColumnDef } from 'material-react-table'
import { IListHistoryPresale } from '../types'

const columnHistoryCoupon: MRT_ColumnDef<IListHistoryPresale>[] = [
  {
    accessorKey: 'transactionCode',
    header: 'Transaction Code',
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
    accessorKey: 'couponCode',
    header: 'Coupon Code',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columnHistoryCoupon
