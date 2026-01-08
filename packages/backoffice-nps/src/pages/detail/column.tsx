import { MRT_ColumnDef } from 'material-react-table'
import { IListHistoryNPS } from 'src/types'
import moment from 'moment'

const columns = (): MRT_ColumnDef<IListHistoryNPS>[] => [
  {
    accessorKey: 'guestCustomerName',
    header: 'Customer Name',
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'customerTierName',
    header: 'Member Tier',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'customerPhoneNumber',
    header: 'Phone Number',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'completionRateRatio',
    header: 'Survey Completion',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() !== '' ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'salesNumber',
    header: 'Sales Number',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() !== '' ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'createdAt',
    header: 'Date',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() !== '' ? moment(cell.getValue<string>()).format('DD/MM/YYYY - HH:mm') : <span>-</span>
  },
  {
    accessorKey: 'triggerStatus',
    header: 'Trigger',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() !== '' ? cell.getValue<string>().toUpperCase() : <span>-</span>)
  },
  {
    accessorKey: 'reward',
    header: 'Reward',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() !== '' ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'customerNpsScore',
    header: 'NPS Score',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() !== '' ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'customerSurveyCompletionStatus',
    header: 'Survey Status',
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() !== '' ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
