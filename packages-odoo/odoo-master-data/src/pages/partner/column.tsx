import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnPartner } from '../../types'
import { ColumnFilterDropdown, ColumnFilterNumber, ColumnFilterString } from 'src/components'

const columns = (): MRT_ColumnDef<IListColumnPartner>[] => [
  {
    accessorKey: 'id_odoo_partner',
    header: 'Id Odoo',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Id Odoo' />
  },
  {
    accessorKey: 'code',
    header: 'Vendor Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>N/A</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Vendor Code' />
  },
  {
    accessorKey: 'name',
    header: 'Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Name' />
  },
  {
    accessorKey: 'ref',
    header: 'Type',
    Cell: ({ cell }) => (cell.getValue<string>() !== 'false' ? cell.getValue<string>() : <span>N/A</span>),
    Filter: ({ column }) => (
      <ColumnFilterDropdown
        options={['User', 'Internal', 'Vendor', 'Customer']}
        column={column}
        placeholder='Filter by Type'
      />
    )
  }
]

export default columns
