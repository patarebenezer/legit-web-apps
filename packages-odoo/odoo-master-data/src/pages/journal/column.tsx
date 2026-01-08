import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnJournal } from '../../types'
import { ColumnFilterDropdown, ColumnFilterNumber, ColumnFilterString } from 'src/components'

const columns = (dataCompany: any): MRT_ColumnDef<IListColumnJournal>[] => [
  {
    accessorKey: 'id_odoo_account_journal',
    header: 'Id Odoo',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Id Odoo' />
  },
  {
    accessorKey: 'code',
    header: 'Journal Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Journal Code' />
  },
  {
    accessorKey: 'name',
    header: 'Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Name' />
  },
  {
    accessorKey: 'type',
    header: 'Type',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Type' />
  },
  {
    accessorKey: 'company_name',
    header: 'Company Name',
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
