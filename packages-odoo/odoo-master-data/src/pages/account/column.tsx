import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnAccount } from '../../types'
import { ColumnFilterDropdown, ColumnFilterNumber, ColumnFilterString } from 'src/components'

const columns = (dataCompany: any): MRT_ColumnDef<IListColumnAccount>[] => [
  {
    accessorKey: 'id_odoo_account',
    header: 'Id Odoo',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Id Odoo' />
  },
  {
    accessorKey: 'code',
    header: 'Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Code' />
  },
  {
    accessorKey: 'name',
    header: 'name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Name' />
  },
  {
    accessorKey: 'account_type',
    header: 'Account Type',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Account Type' />
  },
  {
    accessorKey: 'company_name',
    header: ' Company Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterDropdown
        options={dataCompany ? dataCompany?.map((value: any) => value.name) : []}
        column={column}
        placeholder='Filter by Company Name'
      />
    )
  }
]

export default columns
