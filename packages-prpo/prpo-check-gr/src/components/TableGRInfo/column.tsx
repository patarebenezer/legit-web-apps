import { MRT_ColumnDef } from 'material-react-table'

import { IListGRDetail } from '../../types'

import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (): MRT_ColumnDef<IListGRDetail>[] => [
  {
    accessorKey: 'po_line',
    header: 'PO Line',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
    // enableColumnFilter: false
  },
  {
    accessorKey: 'item_code',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
    // enableColumnFilter: false
  },
  {
    accessorKey: 'qty',
    header: 'QTY',
    Cell: ({ cell }) => (cell.getValue<string>() ? Number(cell.getValue<string>()).toFixed(2) : <span>0</span>),
    size: 60
    // enableColumnFilter: false
  },
  {
    accessorKey: 'receivedate',
    header: 'Received Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY hh:mm') : <span>-</span>,
    size: 60
    // enableColumnFilter: false
  }
]

export default columns
