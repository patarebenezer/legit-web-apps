import { MRT_ColumnDef } from 'material-react-table'

import { IListMultipleQuantity } from '../../types'

import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (params: any): MRT_ColumnDef<IListMultipleQuantity>[] => [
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
    accessorKey: 'item_code',
    header: 'ITEM CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
    // enableColumnFilter: false
  },
  {
    accessorKey: 'item_name',
    header: 'ITEM DESC',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 120
    // enableColumnFilter: false
  },
  {
    accessorKey: 'min_order',
    header: 'MIN QTY',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'uom_min',
    header: 'UoM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'start_date',
    header: 'START DATE',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'end_date',
    header: 'END DATE',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    size: 50
    // enableColumnFilter: false
  }
]

export default columns
