import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnCompany } from '../../types'
import { ColumnFilterNumber, ColumnFilterString } from 'src/components'

const columns = (): MRT_ColumnDef<IListColumnCompany>[] => [
  {
    accessorKey: 'id_odoo_company',
    header: 'Id Odoo',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Id Odoo' />
  },
  {
    accessorKey: 'code',
    header: 'Site Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Site Code' />
  },
  {
    accessorKey: 'name',
    header: 'name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Name' />
  }
]

export default columns
