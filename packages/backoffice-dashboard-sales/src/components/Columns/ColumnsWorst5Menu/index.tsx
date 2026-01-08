import { MRT_ColumnDef } from 'material-react-table'
import { IListWorstMenu } from 'src/types'

const columns = (): MRT_ColumnDef<IListWorstMenu>[] => [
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
