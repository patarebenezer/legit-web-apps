import { MRT_ColumnDef } from 'material-react-table'
import { IListCustomerList } from '../types'
import { Box, TextField } from '@mui/material'
import { styled } from '@mui/material/styles'
import moment from 'moment'
import { CoreUtilsNumbro } from '@backoffice/utils'
import { Check } from '@mui/icons-material'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const ImgStyled = styled('img')(({ theme }) => ({
  width: 34,
  height: 34,
  marginRight: theme.spacing(2),
  // marginTop: theme.spacing(-6),
  borderRadius: 17
}))

const columns = (onClickCustomerListDetail: (_row: IListCustomerList) => void): MRT_ColumnDef<IListCustomerList>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box
        sx={theme => ({
          backgroundColor: theme.palette.primary.main,
          borderRadius: '16px',
          color: '#fff',
          maxWidth: '12ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center',
          cursor: 'pointer'
        })}
        onClick={() => {
          onClickCustomerListDetail(row.original)
        }}
      >
        View Details
      </Box>
    ),
    enableColumnFilter: false
  },
  {
    accessorFn: row => (row.isBlocked ? 'Block' : row.isSuspend ? 'Suspend' : 'Active'),
    header: 'Status',
    filterVariant: 'select',
    filterFn: 'equals',
    filterSelectOptions: [
      { text: 'Active', value: 'Active' },
      { text: 'Block', value: 'Block' },
      { text: 'Suspend', value: 'Suspend' }
    ],
    Cell: ({ cell }) => (
      <Box
        sx={{
          backgroundColor: cell.getValue<string>() === 'Active' ? '#eefbe5' : '#ffeae9',
          borderRadius: '16px',
          color: cell.getValue<string>() === 'Active' ? '#72e128' : '#ff4d49',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'Active' ? 'Active' : cell.getValue<string>() === 'Block' ? 'Block' : 'Suspend'}
      </Box>
    )
  },
  {
    accessorKey: 'memberCode',
    header: 'Member Code',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorKey: 'name',
    header: 'Name',
    enableColumnFilter: false,
    Cell: ({ cell, row }) => (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <ImgStyled
            src={
              row?.original?.gender === 'M'
                ? '/images/avatars/1.png'
                : row?.original?.gender === 'F'
                ? '/images/avatars/4.png'
                : '/images/avatars/2.png'
            }
            alt='Profile Pic'
          />
          {cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>}
        </Box>
      </>
    )
  },
  {
    accessorFn: row => (row.tier ? row.tier : '-'),
    header: 'Tier',
    Cell: ({ cell }) => (cell.getValue<string>() !== '-' ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'mobilePhoneNumber',
    header: 'No Handphone',
    enableColumnFilter: false,
    Cell: ({ row }) =>
      row?.original?.mobilePhoneNumber ? (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span>
            {row?.original?.mobilePhoneCode} {row?.original?.mobilePhoneNumber}
          </span>
          <Box
            sx={{
              width: '14px',
              height: '14px',
              borderRadius: '100%',
              backgroundColor: '#72E128',
              alignItems: 'center',
              justifyContent: 'center',
              display: `${row.original.isMobilePhoneNumberVerified ? 'flex' : 'none'}`
            }}
          >
            <Check
              sx={{
                fontSize: '10px',
                color: '#FFF'
              }}
            />
          </Box>
        </Box>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'dob',
    header: 'Date of Birth',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD MMMM YYYY') : <span>-</span>
  },
  {
    accessorFn: row =>
      row.gender === 'M'
        ? 'M'
        : row.gender === 'F'
        ? 'F'
        : row.gender === '-'
        ? '-'
        : row.gender === null
        ? 'NULL'
        : 'NULL',
    header: 'Gender',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Male', value: 'M' },
      { text: 'Female', value: 'F' },
      { text: 'Other', value: '-' },
      { text: '-', value: 'NULL' }
    ],
    Cell: ({ cell }) =>
      cell.getValue<string>() === 'M'
        ? 'Male'
        : cell.getValue<string>() === 'F'
        ? 'Female'
        : cell.getValue<string>() === '-'
        ? 'Other'
        : '-'
  },
  {
    accessorKey: 'email',
    header: 'Email',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    // accessorKey: 'createdAt',
    accessorFn: (row: any) => (row.createdAt ? new Date(row.createdAt) : null),
    id: 'createdAt',
    header: 'Register At',
    filterFn: 'lessThanOrEqualTo',
    sortingFn: 'datetime',
    Filter: ({ column }) => (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          disableFuture
          inputFormat='DD-MM-YYYY'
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
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD MMMM YYYY') : <span>-</span>
  },
  {
    accessorKey: 'totalSpendingLifetime',
    header: 'Total Spending',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? (
          'Rp. ' + CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())
        ) : (
          <span>Rp. 0</span>
        )}
      </Box>
    )
  },
  {
    accessorKey: 'totalFrequencyTransactionLifetime',
    header: 'Total Frequency',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) => <Box>{cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>}</Box>
  },
  {
    accessorKey: 'coinBalance',
    header: 'Coins Balance',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>-</span>}
      </Box>
    )
  },
  {
    accessorKey: 'source',
    header: 'Source',
    enableColumnFilter: false,
    Cell: ({ cell }) => {
      return cell.getValue<string>() ? (
        cell.getValue<string>().includes('{') && cell.getValue<string>().includes('"') ? (
          cell.getValue<string>().replace(/{/g, '').replace(/}/g, '').replace(/"/g, ' ').replace(/_/g, ' ')
        ) : (
          cell.getValue<string>().replace(/_/g, ' ')
        )
      ) : (
        <span>-</span>
      )
    }
  },
  {
    accessorKey: 'group',
    header: 'Group',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
