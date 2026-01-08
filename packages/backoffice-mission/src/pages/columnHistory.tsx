import { Box, TextField } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListHistory } from '../types'
import { styled } from '@mui/material/styles'
import moment from 'moment'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'

const actionStyle = (theme: any) => {
  return {
    backgroundColor: theme.palette.primary.main,
    borderRadius: '16px',
    color: '#fff',
    maxWidth: '12ch',
    p: '0.25rem',
    textAlign: 'center',
    alignItems: 'center',
    cursor: 'pointer'
  }
}

const ImgStyled = styled('img')(({ theme }) => ({
  width: 34,
  height: 34,
  marginRight: theme.spacing(2),
  marginTop: theme.spacing(-2),
  borderRadius: 17
}))

const columns = (onClickCoinDetail: (_row: IListHistory) => void): MRT_ColumnDef<IListHistory>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box
        sx={theme => actionStyle(theme)}
        onClick={() => {
          onClickCoinDetail(row.original)
        }}
      >
        View Details
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'memberCode',
    header: 'Customer ID',
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorKey: 'customerName',
    header: 'Customer Name',
    enableSorting: false,
    Cell: ({ cell, row }) => (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <ImgStyled
            src={
              row?.original?.gender === 'M'
                ? '/images/avatars/1.png'
                : row?.original?.gender === 'F'
                ? '/images/avatars/4.png'
                : '/images/avatars/1.png'
            }
            alt='Profile Pic'
          />
          {cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>}
        </Box>
      </>
    )
  },
  {
    accessorKey: 'email',
    header: 'Email',
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'phoneNumber',
    header: 'HP',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorFn: (row: any) => (row.date ? new Date(row.date) : null),
    id: 'date',
    header: 'Date',
    enableSorting: false,
    filterFn: 'lessThanOrEqualTo',
    sortingFn: 'datetime',
    Filter: ({ column }) => (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          disableFuture
          inputFormat='DD/MM/YYYY'
          onChange={newValue => {
            column.setFilterValue(newValue)
          }}
          renderInput={params => (
            <TextField {...params} helperText={'Filter By Lesss Than'} sx={{ minWidth: '120px' }} variant='standard' />
          )}
          value={column.getFilterValue()}
        />
      </LocalizationProvider>
    ),
    Cell: ({ cell }) => (cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YY') : <span>-</span>)
  },
  {
    accessorKey: 'missionStatus',
    header: 'Type',
    enableSorting: false,
    Cell: ({ cell }) => (
      <Box
        sx={{
          backgroundColor:
            cell.getValue<string>() === 'COMPLETED'
              ? '#eefbe5'
              : cell.getValue<string>() === 'EXPIRED'
              ? '#ffeae9'
              : '#f3eada',
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'COMPLETED'
              ? '#72e128'
              : cell.getValue<string>() === 'EXPIRED'
              ? '#ff4d49'
              : '#fdb528',
          maxWidth: '11ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'COMPLETED' ? (
          <span>Completed</span>
        ) : cell.getValue<string>() === 'EXPIRED' ? (
          <span>Expired</span>
        ) : cell.getValue<string>() === 'IN PROGRESS' ? (
          <span>In Progress</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Completed', value: 'COMPLETED' },
      { text: 'Expired', value: 'EXPIRED' },
      { text: 'In Progress', value: 'IN PROGRESS' }
    ]
  },
  {
    accessorFn: row => `${row.currentTask}/${row.totalTask}`,
    header: 'Step',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'transactionId',
    header: 'Transaction Id',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
