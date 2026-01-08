import { MRT_ColumnDef } from 'material-react-table'
import moment from 'moment'
import { IListTrackingOrder } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (): MRT_ColumnDef<IListTrackingOrder>[] => [
  {
    accessorKey: 'createdDate',
    header: 'Date & Time',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YYYY HH:mm:ss') : <span>-</span>
  },
  {
    accessorKey: 'statusName',
    header: 'Status',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
