import { MRT_ColumnDef } from 'material-react-table'
import { IListOutlet } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columnsOutlet = (): MRT_ColumnDef<IListOutlet>[] => [
  {
    accessorKey: 'brandName',
    header: 'Brand Name',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'outletCode',
    header: 'Outlet Code',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'outletName',
    header: 'Outlet',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columnsOutlet
