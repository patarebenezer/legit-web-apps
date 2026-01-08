import { MRT_ColumnDef } from 'material-react-table'

import { IListMoqMinOrder } from '../../types'
import { CoreUtilsNumbro } from '@prpo/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (params: any): MRT_ColumnDef<IListMoqMinOrder>[] => [
  {
    header: 'NO',
    Cell: ({ row }) => <>{row.index + 1 + params?.pageSize * (params?.currentPage - 1)}</>,
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'vendor_code',
    header: 'VENDOR CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
    // enableColumnFilter: false
  },
  {
    accessorKey: 'vendor_name',
    header: 'VENDOR NAME',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 120
    // enableColumnFilter: false
  },
  {
    accessorKey: 'whse_code',
    header: 'WHSE CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 120
    // enableColumnFilter: false
  },
  {
    accessorKey: 'amount',
    header: 'AMOUNT',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 50
    // enableColumnFilter: false
  }
]

export default columns
