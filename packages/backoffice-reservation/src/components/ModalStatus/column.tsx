import { MRT_ColumnDef } from 'material-react-table'
import { IPropsListTableStatus } from 'src/types'

const columnStatus: MRT_ColumnDef<IPropsListTableStatus>[] = [
  {
    accessorKey: 'visitTime',
    header: 'Visit Time',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'customerName',
    header: 'Customer Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'phoneNumber',
    header: 'Phone No.',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'pax',
    header: 'Pax',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'table',
    header: 'Table',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columnStatus
