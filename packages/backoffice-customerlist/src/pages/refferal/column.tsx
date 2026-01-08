import { MRT_ColumnDef } from 'material-react-table'
import { IListCustomerList } from '../../types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (onClickCustomerListDetail: (_row: IListCustomerList) => void): MRT_ColumnDef<IListCustomerList>[] => [
  {
    accessorKey: 'id',
    header: 'Order ID',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'createdAt',
    header: 'Order Date',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'name',
    header: 'Type',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'id',
    header: 'Transaction ID',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'totalSpanding',
    header: 'Total Coins',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  }
]

export default columns
