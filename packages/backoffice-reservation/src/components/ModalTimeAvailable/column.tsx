import { MRT_ColumnDef } from 'material-react-table'
import { IPropsListTimeAvailablee } from 'src/types'

const column: MRT_ColumnDef<IPropsListTimeAvailablee>[] = [
  {
    accessorKey: 'time',
    header: 'Time',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default column
