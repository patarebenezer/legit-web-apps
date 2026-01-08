import { MRT_ColumnDef } from 'material-react-table'
import { IListHistoryDisbursement } from 'src/types'
import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columnReceive = (): MRT_ColumnDef<IListHistoryDisbursement>[] => [
  {
    accessorKey: 'header_id',
    header: 'ID',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    enableColumnFilter: false,
    size: 75
  },
  {
    accessorKey: 'description',
    header: 'Description',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    header: 'Processed By',
    Cell: ({ row }) => (row.original.processed_by != null ? row.original.processed_by.userfullname : <span>-</span>),
    size: 225,
    enableColumnFilter: false
  },
  {
    accessorKey: 'process_date',
    header: 'Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    enableColumnFilter: false
  }
]

export default columnReceive
