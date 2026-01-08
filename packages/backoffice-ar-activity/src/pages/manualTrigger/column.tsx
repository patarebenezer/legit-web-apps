import { MRT_ColumnDef } from 'material-react-table'
import { IListHistoryManualTrigger } from 'src/types'
import { Commons } from '@backoffice/utils'
import { Box } from '@mui/material'
import { startCase, lowerCase, camelCase } from 'lodash'
import moment from 'moment'

const toTitleCase = (str: any) => {
  return startCase(lowerCase(startCase(camelCase(str)).replace(/ /g, '')))
}

const statusColor = [
  { status: 'ACTIVE', color: '#72e128', bgColor: '#eefbe5' },
  { status: 'INACTIVE', color: '#616376', bgColor: '#EFEFF0' },
  { status: 'DRAFT', color: '#fdb528', bgColor: '#f3eada' }
]

const columns: MRT_ColumnDef<IListHistoryManualTrigger>[] = [
  {
    accessorKey: 'memberName',
    header: 'User Name',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'phoneNumber',
    header: 'Phone Number',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'createdDate',
    header: 'Date',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>
  },
  {
    accessorKey: 'rewardType',
    header: 'Reward Type',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? toTitleCase(cell.getValue<string>()) : <span>-</span>)
  },
  {
    accessorKey: 'rewardValue',
    header: 'Reward',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell, row }) =>
      row?.original?.rewardType === 'NO_REWARD' ? (
        <span>-</span>
      ) : row?.original?.rewardType === 'COINS' || row?.original?.rewardType === 'TOKEN' ? (
        Commons.numberSeparator(cell.getValue<string>())
      ) : (
        cell.getValue<string>() ?? <span>-</span>
      )
  },
  {
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={{
          borderRadius: '16px',
          backgroundColor: statusColor.find((e: any) => cell.getValue<string>() === e.status)?.bgColor,
          color: statusColor.find((e: any) => cell.getValue<string>() === e.status)?.color,
          py: '0.25rem',
          px: '25px',
          width: 'min-content',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {toTitleCase(cell.getValue<string>())}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'ACTIVE' },
      { text: 'Non Active', value: 'INACTIVE' },
      { text: 'Draft', value: 'Draft' }
    ],
    enableSorting: false
  }
]

export default columns
