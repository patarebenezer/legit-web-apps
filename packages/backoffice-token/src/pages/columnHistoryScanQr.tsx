import { MRT_ColumnDef } from 'material-react-table'
import { IListHistoryPresale } from '../types'

const columnHistoryScanQr: MRT_ColumnDef<IListHistoryPresale>[] = [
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
    accessorKey: 'memberName',
    header: 'Member Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columnHistoryScanQr
