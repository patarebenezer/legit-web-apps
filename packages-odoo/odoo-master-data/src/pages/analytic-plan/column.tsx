import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnAnalyticPlan } from '../../types'
import { ColumnFilterDropdown, ColumnFilterString } from 'src/components'

const columns = (dataCompany: any): MRT_ColumnDef<IListColumnAnalyticPlan>[] => [
  {
    accessorKey: 'name',
    header: 'Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Name' />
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
