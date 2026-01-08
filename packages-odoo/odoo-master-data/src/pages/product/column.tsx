import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnProduct } from 'src/types'
import { ColumnFilterNumber, ColumnFilterString } from 'src/components'

const columns = (): MRT_ColumnDef<IListColumnProduct>[] => [
  {
    accessorKey: 'id_odoo_product',
    header: 'Id Odoo',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Id Odoo' />
  },
  {
    accessorKey: 'code',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() !== 'false' ? cell.getValue<string>() : <span>N/A</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Item Code' />
  },
  {
    accessorKey: 'name',
    header: 'Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Name' />
  },
  {
    accessorKey: 'categ_id',
    header: 'Category Id',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Category Id' />
  },
  {
    accessorKey: 'uom_id',
    header: 'UOM ID',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by UOM Id' />
  }
]

export default columns
