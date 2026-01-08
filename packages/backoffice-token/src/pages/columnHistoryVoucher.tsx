import { MRT_ColumnDef } from 'material-react-table'
import { IListHistoryPresale } from '../types'

const columnHistoryVoucher: MRT_ColumnDef<IListHistoryPresale>[] = [
  {
    accessorKey: 'transactionId',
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
    accessorKey: 'voucherCode',
    header: 'Voucher Code',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columnHistoryVoucher
