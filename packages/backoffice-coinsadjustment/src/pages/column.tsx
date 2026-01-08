import { MRT_ColumnDef } from 'material-react-table'
import { IListCoinsAdjustment } from '../types'
import { Box, Link, Typography } from '@mui/material'
import moment from 'moment'
import { CoreUtilsNumbro } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (onClickCoinDetail: (_row: IListCoinsAdjustment) => void): MRT_ColumnDef<IListCoinsAdjustment>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <>
        <Box
          sx={theme => ({
            backgroundColor: theme.palette.primary.main,
            borderRadius: '16px',
            color: '#fff',
            maxWidth: '12ch',
            p: '0.25rem',
            px: '0.75rem',
            textAlign: 'center',
            alignItems: 'center',
            cursor: 'pointer'
          })}
          onClick={() => {
            onClickCoinDetail(row.original)
          }}
        >
          View
        </Box>
      </>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorFn: row => `${moment(row.date).format('DD/MM/YYYY')}`,
    header: 'Date',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={{
          backgroundColor:
            cell.getValue<string>() === 'COMPLETED'
              ? '#eefbe5'
              : cell.getValue<string>() === 'FAILED'
              ? '#ffeae9'
              : '#f3eada',
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'COMPLETED'
              ? '#72e128'
              : cell.getValue<string>() === 'FAILED'
              ? '#ff4d49'
              : '#fdb528',
          maxWidth: '12ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'COMPLETED' ? (
          <span>Completed</span>
        ) : cell.getValue<string>() === 'FAILED' ? (
          <span>Failed</span>
        ) : cell.getValue<string>() === 'PENDING' ? (
          <span>Pending</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Completed', value: 'COMPLETED' },
      { text: 'Pending', value: 'PENDING' },
      { text: 'Failed', value: 'FAILED' }
    ],
    enableSorting: false
  },
  {
    accessorKey: 'memberCode',
    header: 'Member Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'name',
    header: 'Customer Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'tierMembership',
    header: 'Tier Membership',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorFn: row =>
      `${
        row.type === 'ADDITION'
          ? '+ ' + CoreUtilsNumbro.default.formatCurrency(row.coinsAdjustment)
          : '- ' + CoreUtilsNumbro.default.formatCurrency(row.coinsAdjustment)
      }`,
    header: 'Coins Adjustment',
    Cell: ({ cell, row }) =>
      row.original.type === 'ADDITION' ? (
        <Typography sx={{ color: '#73e12e' }}>{cell.getValue<string>()}</Typography>
      ) : (
        <Typography sx={{ color: '#ff4d53' }}>{cell.getValue<string>()}</Typography>
      ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'reason',
    header: 'Reason',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'linkDocument',
    header: 'Upload Doc',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
          Document
        </Link>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'adjustedBy',
    header: 'Adjusted by',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  }
]

export default columns
