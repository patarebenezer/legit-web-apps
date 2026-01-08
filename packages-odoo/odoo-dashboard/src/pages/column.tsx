import { MRT_ColumnDef } from 'material-react-table'
import { IListColumn } from 'src/types'

const columns = (): MRT_ColumnDef<IListColumn>[] => [
  {
    accessorKey: 'name_trx',
    header: 'Type',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'total',
    header: 'All',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>)
  },
  {
    accessorKey: 'send',
    header: 'Sync',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>)
  },
  {
    accessorKey: 'not_send',
    header: 'Not Sync',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>)
  }
]

export default columns
