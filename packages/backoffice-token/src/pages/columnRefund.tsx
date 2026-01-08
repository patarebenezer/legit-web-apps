import { MRT_ColumnDef } from 'material-react-table'
import { IListReport } from '../types'

const columnRefund: MRT_ColumnDef<IListReport>[] = [
  {
    accessorKey: 'paymentMethod',
    header: 'Payment Method',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'dmTopUp',
    header: 'DM Top Up',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'dmRefund',
    header: 'Refund Max',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columnRefund
