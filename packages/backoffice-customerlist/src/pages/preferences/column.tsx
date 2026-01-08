import { MRT_ColumnDef } from 'material-react-table'
import { IListPreferences } from '../../types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (): MRT_ColumnDef<IListPreferences>[] => [
  {
    accessorKey: 'category',
    header: 'Category',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'preferenceItem',
    header: 'Preferences',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  }
]

export default columns
