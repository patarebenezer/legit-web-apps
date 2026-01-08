import { MRT_ColumnDef } from 'material-react-table'

import { IListGRSended } from '../../types'

import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (): MRT_ColumnDef<IListGRSended>[] => [
  {
    accessorKey: 'req_user',
    header: 'Request User',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
    // enableColumnFilter: false
  },

  {
    accessorKey: 'sub_date',
    header: 'Submission Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY hh:mm') : <span>-</span>,
    size: 60
    // enableColumnFilter: false
  },
  {
    accessorKey: 'report_out_path',
    header: 'Report Output Path',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
    // enableColumnFilter: false
  }
]

export default columns
