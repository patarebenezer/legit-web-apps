import { MRT_ColumnDef } from 'material-react-table'
import { IListSalesMenu } from 'src/types'

const columns = (): MRT_ColumnDef<IListSalesMenu>[] => [
  {
    header: 'No.',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ row }) => <span>{row.index + 1}</span>,
    size: 10
  },
  {
    accessorKey: 'menuItemName',
    header: 'Menu Name',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 300
  }
]

export default columns
