import { MRT_ColumnDef } from 'material-react-table'
import { IListArActivity } from 'src/types'
import { Box } from '@mui/material'
import { startCase, lowerCase, camelCase } from 'lodash'
import moment from 'moment'

const toTitleCase = (str: any) => {
  return startCase(lowerCase(startCase(camelCase(str)).replace(/ /g, '')))
}

const buttonSx = (hasAccses: boolean) => {
  return {
    backgroundColor: hasAccses ? '#666CFF' : '#9e9e9e',
    borderRadius: '16px',
    color: '#FFFF',
    py: '0.25rem',
    px: '25px',
    width: 'min-content',
    textAlign: 'center',
    alignItems: 'center',
    cursor: hasAccses ? 'pointer' : 'no-drop'
  }
}

const statusColor = [
  { status: 'ACTIVE', color: '#72e128', bgColor: '#eefbe5' },
  { status: 'INACTIVE', color: '#616376', bgColor: '#EFEFF0' },
  { status: 'DRAFT', color: '#fdb528', bgColor: '#f3eada' }
]

const periodeFormat = (start: string, end: string) =>
  `${moment(start).format('DD-MM-YYYY')} - ${moment(end).format('DD-MM-YYYY')}`

const columns = (
  onClickViewDetail: (_row: IListArActivity) => void,
  onClickManualTrigger: (_row: IListArActivity) => void,
  hasAccess: boolean
): MRT_ColumnDef<IListArActivity>[] => [
  {
    enableColumnFilter: false,
    enableSorting: false,
    header: 'Action',
    Cell: ({ row }) => (
      <Box
        sx={() => buttonSx(true)}
        onClick={() => {
          onClickViewDetail(row.original)
        }}
      >
        View
      </Box>
    )
  },
  {
    accessorKey: 'name',
    header: 'Activity Name',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'triggrerActivity',
    header: 'AR Triggers',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        cell.getValue<string>() === 'MANUAL_TRIGGER' ? (
          <Box
            sx={() => buttonSx(hasAccess)}
            onClick={() => {
              hasAccess ? onClickManualTrigger(row.original) : {}
            }}
          >
            Manual Trigger
          </Box>
        ) : (
          toTitleCase(cell.getValue<string>())
        )
      ) : (
        <span>-</span>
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
  },
  {
    accessorFn: row => `${periodeFormat(row.periodeStart, row.periodeEnd)}`,
    header: 'Periode',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
