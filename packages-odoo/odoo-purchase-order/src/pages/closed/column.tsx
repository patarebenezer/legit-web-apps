import { MRT_ColumnDef } from 'material-react-table'
import { ColumnFilterDropdown, ColumnFilterString } from 'src/components'
import { IListColumnPOClose } from 'src/types'

const columns = (dataCompany: any): MRT_ColumnDef<IListColumnPOClose>[] => [
  {
    accessorKey: 'name',
    header: 'Number PO',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Number PO' />
  },
  {
    accessorKey: 'company',
    header: 'Company Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterDropdown
        options={dataCompany ? dataCompany?.map((value: any) => value.name) : []}
        column={column}
        placeholder='Filter by Company Name'
      />
    )
  },
  {
    accessorKey: 'invoice_status',
    header: 'Invoice Status',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  }
]

export default columns
