import { Link, Box, IconButton, Tooltip } from '@mui/material'
import { MRT_ColumnDef, MRT_Row } from 'material-react-table'
import { IPropsTask } from '../types'
import { RemoveRedEyeOutlined, DeleteOutlineOutlined } from '@mui/icons-material'
import { startCase, camelCase } from 'lodash'
import { CoreUtilsNumbro } from '@backoffice/utils'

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

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, '')
}

const columns = (
  onClickDetail: (_row: MRT_Row<IPropsTask>) => void,
  onClickDelete: (_row: MRT_Row<IPropsTask>) => void,
  onClickDuplicate: (_row: MRT_Row<IPropsTask>) => void,
  status: string,
  visible: boolean
): MRT_ColumnDef<IPropsTask>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {status === 'DRAFT' && (
          <Tooltip sx={{ display: visible ? 'block' : 'none' }} title='Delete Brand'>
            <IconButton
              size='large'
              onClick={() => {
                onClickDelete(row)
              }}
            >
              <DeleteOutlineOutlined />
            </IconButton>
          </Tooltip>
        )}
        <Tooltip title='View Details'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickDetail(row)
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'taskName',
    header: 'Task Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'taskType',
    header: 'Task Type',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === 'FREQUENCY_TRANSACTION' ? (
        <span>Frequency Transaction</span>
      ) : cell.getValue<string>() === 'SPENDING_TRANSACTION' ? (
        <span>Spending Transaction</span>
      ) : cell.getValue<string>() ? (
        cell.getValue<string>()
      ) : (
        <span>-</span>
      )
  },
  {
    accessorFn: row =>
      `${
        row.taskType === 'FREQUENCY_TRANSACTION' || row.taskType === 'Frequency Transaction'
          ? `${CoreUtilsNumbro.default.formatCurrency(row.taskTypeValue)}x`
          : `Rp. ${CoreUtilsNumbro.default.formatCurrency(row.taskTypeValue)}`
      }`,
    header: 'Total / Amount',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'minSpending',
    header: 'Minimum Spending',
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
    )
  },
  {
    accessorKey: 'selectDay',
    header: 'Days Of The Week',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === 'NONE' ? (
        <span>-</span>
      ) : cell.getValue<string>() ? (
        toPascalCase(cell.getValue<string>())
      ) : (
        <span>-</span>
      )
  },
  {
    accessorFn: row => `${row.timeFrom ?? ''} - ${row.timeUntil ?? ''}`,
    header: 'Time Y/N',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'rewardType',
    header: 'Mission Rewards',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === 'CASHBACK_COINS' ? (
        <span>Cashback Coins</span>
      ) : cell.getValue<string>() === 'FREE_ITEM' ? (
        <span>Free Item</span>
      ) : cell.getValue<string>() === 'CASH_DISCOUNT' ? (
        <span>Cash Discount</span>
      ) : cell.getValue<string>() === 'NO_REWARD' ? (
        <span>No Reward</span>
      ) : cell.getValue<string>() ? (
        cell.getValue<string>()
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'imageUrl',
    header: 'Image',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
          Link Image
        </Link>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'brands',
    header: 'Brands',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === '' ? 'All' : cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>
  },
  {
    accessorKey: 'outlets',
    header: 'Outlet',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === '' ? 'All' : cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>
  },
  {
    accessorKey: 'categoryOutlets',
    header: 'Category Outlet',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === '' ? 'All' : cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>
  },
  {
    accessorKey: 'categoryGroups',
    header: 'Category Gorup (General)',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === '' ? 'All' : cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>
  },
  {
    accessorKey: 'categoryGenerals',
    header: 'Category (General)',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === '' ? 'All' : cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>
  },
  {
    accessorKey: 'duplicate',
    header: 'Duplicate',
    Cell: ({ row }) => (
      <Box
        sx={theme => actionStyle(theme)}
        onClick={() => {
          onClickDuplicate(row)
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
