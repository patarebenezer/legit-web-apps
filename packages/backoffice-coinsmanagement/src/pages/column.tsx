import { MRT_ColumnDef } from 'material-react-table'
import { IListCoinsManagement } from '../types'
import { startCase, lowerCase } from 'lodash'
import { Box } from '@mui/material'
import moment from 'moment'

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

const toTitleCase = (str: any) => {
  return startCase(lowerCase(str))
}

const columns = (
  onClickCoinDetail: (_row: IListCoinsManagement) => void,
  onClickDuplicate: (_row: IListCoinsManagement) => void
): MRT_ColumnDef<IListCoinsManagement>[] => [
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
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={{
          backgroundColor:
            cell.getValue<string>() === 'active'
              ? '#eefbe5'
              : cell.getValue<string>() === 'inActive'
              ? '#ffeae9'
              : '#f3eada',
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'active'
              ? '#72e128'
              : cell.getValue<string>() === 'inActive'
              ? '#ff4d49'
              : '#fdb528',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'active' ? (
          <span>Active</span>
        ) : cell.getValue<string>() === 'inActive' ? (
          <span>InActive</span>
        ) : cell.getValue<string>() === 'draft' ? (
          <span>Draft</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'active' },
      { text: 'InActive', value: 'inActive' },
      { text: 'Draft', value: 'draft' }
    ],
    enableSorting: false
  },
  {
    accessorKey: 'id',
    header: 'Coins Id',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'name',
    header: 'Coins Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'type',
    header: 'Coins Source',
    Cell: ({ cell }) =>
      cell.getValue<string>() === 'first_transaction' ? (
        <span>First Transaction</span>
      ) : cell.getValue<string>() === 'transaction' ? (
        <span>Transaction</span>
      ) : cell.getValue<string>() === 'referral' ? (
        <span>Referral</span>
      ) : cell.getValue<string>() === 'mission' ? (
        <span>Misson</span>
      ) : (
        <span>{toTitleCase(cell.getValue<string>())}</span>
      ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'First Transaction', value: 'first_transaction' },
      { text: 'Transaction', value: 'transaction' },
      { text: 'Referral', value: 'referral' },
      { text: 'Membership', value: 'membership' },
      { text: 'Mission', value: 'mission' },
      { text: 'AR Reward', value: 'ar_reward' },
      { text: 'Deduction', value: 'deduction' },
      { text: 'Addition', value: 'addition' },
      { text: 'Compliment', value: 'compliment' },
      { text: 'Reward', value: 'reward' },
      { text: 'Gift', value: 'gift' }
    ],
    enableSorting: false
  },
  {
    accessorKey: 'sourceAccumulation',
    header: 'Accumulation Coins',
    Cell: ({ cell }) =>
      cell.getValue<string>() === 'total_transaction' ? (
        <span>Total Transaction</span>
      ) : cell.getValue<string>() === 'gross_provit' ? (
        <span>Product Item</span>
      ) : (
        <span>-</span>
      ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Total Transaction', value: 'total_transaction' },
      { text: 'Product Item', value: 'gross_provit' }
    ],
    enableSorting: false
  },
  {
    accessorFn: row => `${moment(row.validFrom).format('DD-MM-YYYY')} - ${moment(row.validTo).format('DD-MM-YYYY')}`,
    header: 'Periode',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorFn: row => `${row.expiredCoin} Days`,
    header: 'Expired Days',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'duplicate',
    header: 'Duplicate',
    Cell: ({ row }) =>
      row.original.type !== 'mission' && (
        <Box
          sx={theme => actionStyle(theme)}
          onClick={() => {
            onClickDuplicate(row.original)
          }}
        >
          Duplicate
        </Box>
      ),
    enableColumnFilter: false,
    enableSorting: false
  }
]

export default columns
