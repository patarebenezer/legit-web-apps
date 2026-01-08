import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnProductCategory } from '../../types'
import { ColumnFilterNumber, ColumnFilterString } from 'src/components'

const columns = (): MRT_ColumnDef<IListColumnProductCategory>[] => [
  {
    accessorKey: 'id_odoo_category',
    header: 'Id Odoo',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Id Odoo' />
  },
  {
    accessorKey: 'name',
    header: 'name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by name' />
  }
]

export default columns
