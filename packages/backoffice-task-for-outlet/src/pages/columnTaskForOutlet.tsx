import { Box, IconButton, Stack, TextField } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { ListTaskForOutletProps } from 'src/types'
import { format } from 'date-fns'
import { Close } from '@mui/icons-material'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { Commons } from '@backoffice/utils'
import { startCase, camelCase } from 'lodash'

const buttonActionStyle = (
  theme: any,
  customColor: 'MAIN' | 'SECONDARY',
  variant: 'FILLED' | 'OUTLINED',
  enable: 'ENABLED' | 'DISABLED'
) => {
  const themeColor = {
    MAIN: theme.palette.primary.main,
    SECONDARY: theme.palette.secondary.main
  }

  const backgroundColor = variant === 'FILLED' ? themeColor[customColor] : undefined
  const borderColor = variant === 'OUTLINED' ? themeColor[customColor] : undefined
  const border = variant === 'OUTLINED' ? 1 : 0
  const color = variant === 'OUTLINED' ? themeColor[customColor] : '#FFF'

  return {
    display: 'inline-flex',
    backgroundColor,
    borderColor,
    border,
    borderRadius: '16px',
    color,
    py: '4px',
    px: '16px',
    textAlign: 'center',
    cursor: enable === 'ENABLED' ? 'pointer' : 'default'
  }
}

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ').toUpperCase()
}

const statusChipStyle = (status: string) => {
  let backgroundColor: string
  let color: string

  switch (status) {
    case 'Expired':
      backgroundColor = '#eefbe5'
      color = '#72e128'
      break
    case 'In Progress':
      backgroundColor = '#e6ffff'
      color = '#51d0fb'
      break
    case 'Not Started':
      backgroundColor = '#ecf2f9'
      color = '#6D788D80'
      break
    default:
      backgroundColor = '#f3eada'
      color = '#fdb528'
  }

  return {
    display: 'inline-flex',
    backgroundColor,
    borderRadius: '16px',
    color,
    py: '4px',
    px: '16px',
    textAlign: 'center',
    alignItems: 'center'
  }
}

const columnTaskForOutlet = (
  pagination: { pageIndex: number; pageSize: number },
  onClickView: (row: ListTaskForOutletProps) => void,
  onClickShowBrandOutlet: (row: ListTaskForOutletProps) => void,
  onClickDelete: (row: { id: string }) => void
): MRT_ColumnDef<ListTaskForOutletProps>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Stack spacing={3} direction='row'>
        <Box
          onClick={() => onClickView(row.original)}
          sx={theme => buttonActionStyle(theme, 'MAIN', 'FILLED', 'ENABLED')}
        >
          View
        </Box>

        <Box
          onClick={() => onClickDelete(row.original)}
          sx={theme => buttonActionStyle(theme, 'MAIN', 'FILLED', 'ENABLED')}
        >
          Delete
        </Box>
      </Stack>
    ),
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  },
  {
    header: 'Task Name',
    accessorKey: 'name'
  },
  {
    enableSorting: false,
    header: 'Status',
    accessorKey: 'status',
    Cell: ({ row }) => <Box sx={statusChipStyle(row.original.status)}>{row.original.status}</Box>,
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Expired', value: 'EXPIRED' },
      { text: 'In Progress', value: 'IN PROGRESS' },
      { text: 'Not Started', value: 'NOT STARTED' }
    ]
  },
  {
    enableSorting: false,
    header: 'KPI',
    accessorKey: 'kpiType',
    Cell: ({ row }) => {
      if (row.original.name === 'NO_PROGRAM') {
        return '-'
      }
      if (row.original.kpiType === 'SALES') {
        return 'Total Sales (Rp)'
      }
      if (row.original.kpiType === 'FREQUENCY') {
        return 'Total Transactions (qty)'
      }
      return Commons.toUpperCaseSentence(row.original.kpiType)
    },
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'No Program', value: 'NO_PROGRAM' },
      { text: 'Total Sales (Rp)', value: 'SALES' },
      { text: 'Total Transactions (qty)', value: 'FREQUENCY' }
    ]
  },
  {
    header: 'Brand And Outlet',
    Cell: ({ row }) => (
      <Box
        onClick={() => onClickShowBrandOutlet(row.original)}
        sx={theme => buttonActionStyle(theme, 'MAIN', 'OUTLINED', 'ENABLED')}
      >
        View All Brand And Outlet
      </Box>
    ),
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  },
  {
    header: 'Start At',
    accessorKey: 'startAt',
    Filter: ({ column }) => {
      return (
        <>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <DatePicker
                inputFormat='DD/MM/YYYY'
                onChange={(newValue: any) => {
                  column.setFilterValue(newValue.format('YYYY-MM-DD 00:00:00'))
                }}
                renderInput={params => (
                  <TextField {...params} sx={{ minWidth: '120px' }} variant='standard'></TextField>
                )}
                value={!column.getFilterValue() ? null : column.getFilterValue()}
              />
              <Box>
                <IconButton
                  size='large'
                  onClick={() => {
                    column.setFilterValue('')
                  }}
                >
                  <Close />
                </IconButton>
              </Box>
            </Box>
          </LocalizationProvider>
        </>
      )
    },
    Cell: ({ row }) => format(new Date(row.original.startAt), 'dd MMM yyyy')
  },
  {
    header: 'End At',
    accessorKey: 'endAt',
    Filter: ({ column }) => {
      return (
        <>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <DatePicker
                inputFormat='DD/MM/YYYY'
                onChange={(newValue: any) => {
                  column.setFilterValue(newValue.format('YYYY-MM-DD 00:00:00'))
                }}
                renderInput={params => (
                  <TextField {...params} sx={{ minWidth: '120px' }} variant='standard'></TextField>
                )}
                value={!column.getFilterValue() ? null : column.getFilterValue()}
              />
              <Box>
                <IconButton
                  size='large'
                  onClick={() => {
                    column.setFilterValue('')
                  }}
                >
                  <Close />
                </IconButton>
              </Box>
            </Box>
          </LocalizationProvider>
        </>
      )
    },
    Cell: ({ row }) => format(new Date(row.original.endAt), 'dd MMM yyyy')
  },
  {
    enableSorting: false,
    header: 'Set Repeat',
    accessorKey: 'repeatType',
    Cell: ({ cell }) => (cell.getValue<string>() ? toPascalCase(cell.getValue<string>()) : <span>-</span>),
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'No Repeat', value: 'null' },
      { text: 'Daily', value: 'DAILY' },
      { text: 'Weekly', value: 'WEEKLY' },
      { text: 'Monthly', value: 'MONTHLY' },
      { text: 'Yearly', value: 'YEARLY' }
    ]
  }
]

export default columnTaskForOutlet
