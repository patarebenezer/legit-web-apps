import { MRT_ColumnDef } from 'material-react-table'
import { IListHistoryGeneral } from 'src/types'
import moment from 'moment'
import { startCase, camelCase } from 'lodash'

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ')
}

const columns = (): MRT_ColumnDef<IListHistoryGeneral>[] => [
  {
    accessorKey: 'memberName',
    header: 'Customer Name',
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'memberTier',
    header: 'Member Tier',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'phoneNumber',
    header: 'Phone Number',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'progressSurvey',
    header: 'Survey Completion',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <span>
          {cell.getValue<string>()}/{row?.original?.totalSurvey}{' '}
        </span>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'salesNum',
    header: 'Sales Number',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'date',
    header: 'Date',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YYYY - HH:mm') : <span>-</span>
  },
  {
    accessorKey: 'trigger',
    header: 'Trigger',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? toPascalCase(cell.getValue<string>()) : <span>-</span>)
  },
  {
    accessorKey: 'reward',
    header: 'Reward',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? toPascalCase(cell.getValue<string>()) : <span>-</span>)
  },
  {
    accessorKey: 'rewardName',
    header: 'Voucher Name',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'rewardValue',
    header: 'Coin Amount',
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'status',
    header: 'Survey Status',
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
