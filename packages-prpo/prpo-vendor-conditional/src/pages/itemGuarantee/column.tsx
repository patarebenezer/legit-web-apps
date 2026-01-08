import { MRT_ColumnDef } from 'material-react-table'
import { IListItemGuarantee } from '../../types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (params: any): MRT_ColumnDef<IListItemGuarantee>[] => [
  {
    header: 'NO',
    // Cell: ({ row }) => <>{row.index + 1 + params?.pageSize * (params?.currentPage - 1)}</>,
    Cell: ({ row }) => <>{row.index + 1}</>,
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'whse_code',
    header: 'WHSE CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
    // enableColumnFilter: false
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
    size: 220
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
    accessorKey: 'item_desc',
    header: 'ITEM DESC',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 220
    // enableColumnFilter: false
  },
  {
    accessorKey: 'uom',
    header: 'UoM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'crate_guarantee',
    header: 'CREATED GUARANTEE',
    Cell: ({ cell }) => (cell.getValue<string>() ? 'YES' : 'NO'),
    size: 120
    // enableColumnFilter: false
  },
  {
    accessorKey: 'bottle_guarantee',
    header: 'Bottle Guarantee',
    Cell: ({ cell }) => (cell.getValue<string>() ? 'YES' : 'NO'),
    size: 120
    // enableColumnFilter: false
  }
]

export default columns
