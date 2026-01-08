import { MRT_ColumnDef } from 'material-react-table'
import { IPropsListTable } from 'src/types'

const column: MRT_ColumnDef<IPropsListTable>[] = [
  {
    accessorKey: 'tableName',
    header: 'Table Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'tableSectionName',
    header: 'Area',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default column
