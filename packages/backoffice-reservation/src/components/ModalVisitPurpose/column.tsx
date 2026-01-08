import { MRT_ColumnDef } from 'material-react-table'
import { IPropsListVisitPurpose } from 'src/types'

const column: MRT_ColumnDef<IPropsListVisitPurpose>[] = [
  {
    accessorKey: 'visitPurposeName',
    header: 'Visit Purpose',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default column
