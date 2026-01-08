import { MRT_ColumnDef } from 'material-react-table'
import { IListRaffles } from '../types'
import { Box, Select, MenuItem } from '@mui/material'
import moment from 'moment'
import { CoreUtilsNumbro } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (onClickCoinDetail: (_row: IListRaffles) => void): MRT_ColumnDef<IListRaffles>[] => [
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
          onClickCoinDetail(row.original)
        }}
      >
        View Details
      </Box>
    ),
    enableColumnFilter: false
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableColumnFilter: false,
    Cell: ({ cell }) => (
      <Box
        sx={{
          backgroundColor:
            cell.getValue<string>() === 'COMPLETED'
              ? '#eefbe5'
              : cell.getValue<string>() === 'WAITING_RAFFLE'
              ? '#ededff'
              : cell.getValue<string>() === 'REGISTRATION'
              ? '#e5f8fe'
              : '#f3eada',
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'COMPLETED'
              ? '#72e128'
              : cell.getValue<string>() === 'WAITING_RAFFLE'
              ? '#666CFF'
              : cell.getValue<string>() === 'REGISTRATION'
              ? '#26C6F9'
              : '#fdb528',
          maxWidth: '12ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'COMPLETED' ? (
          <span>Completed</span>
        ) : cell.getValue<string>() === 'WAITING_RAFFLE' ? (
          <span>Waiting Raffle</span>
        ) : cell.getValue<string>() === 'REGISTRATION' ? (
          <span>Registration</span>
        ) : cell.getValue<string>() === 'DRAFT' ? (
          <span>Draft</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    Filter: ({ column }) => (
      <Select
        labelId='demo-simple-select-label'
        id='demo-simple-select'
        value={column.getFilterValue()}
        label='Status'
        size='small'
        onChange={val => column.setFilterValue(val.target.value)}
      >
        <MenuItem value='COMPLETED'>Completed</MenuItem>
        <MenuItem value='WAITING_RAFFLES'>Waiting Raffle</MenuItem>
        <MenuItem value='REGISTRASION'>Registrasion</MenuItem>
        <MenuItem value='DRAFT'>Draft</MenuItem>
      </Select>
    )
  },
  {
    accessorKey: 'programName',
    header: 'Program Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'typeTransaction',
    header: 'Type',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === 'FIRST_TRANSACTION' ? (
        <span>First Transaction</span>
      ) : cell.getValue<string>() === 'REFFERAL' ? (
        <span>Refferal</span>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'minTransaction',
    header: 'Min Trx',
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
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Box sx={{ paddingLeft: '37px' }}>Rp.</Box>{' '}
            <span>{CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())}</span>{' '}
          </Box>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    enableSorting: false
  },
  {
    accessorKey: 'periodeFrom',
    header: 'Periode From',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YYYY HH:mm') : <span>-</span>
  },
  {
    accessorKey: 'periodeTo',
    header: 'Periode To',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YYYY HH:mm') : <span>-</span>
  },
  {
    accessorKey: 'totalCustomer',
    header: 'Total Customer',
    enableColumnFilter: false,
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? (
          <Box>
            <span>{CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())}</span>{' '}
          </Box>
        ) : (
          <span>-</span>
        )}
      </Box>
    )
  },
  {
    accessorKey: 'totalJoin',
    header: 'Total Join',
    enableColumnFilter: false,
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? (
          <Box>
            <span>{CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())}</span>{' '}
          </Box>
        ) : (
          <span>-</span>
        )}
      </Box>
    )
  },
  {
    accessorKey: 'winner',
    header: 'Winner',
    enableColumnFilter: false,
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? (
          <Box>
            <span>{CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())}</span>{' '}
          </Box>
        ) : (
          <span>-</span>
        )}
      </Box>
    )
  },
  {
    accessorKey: 'totalGift',
    header: 'Total Hadiah',
    enableColumnFilter: false,
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? (
          <Box>
            <span>{CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())}</span>{' '}
          </Box>
        ) : (
          <span>-</span>
        )}
      </Box>
    )
  },
  {
    accessorKey: 'raffleDate',
    header: 'Raffle Date',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YYYY HH:mm') : <span>-</span>
  }
]

export default columns
