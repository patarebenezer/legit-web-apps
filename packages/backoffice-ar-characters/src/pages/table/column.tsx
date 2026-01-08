import { MRT_ColumnDef } from 'material-react-table'
import { IListARCharacters } from 'src/types'
import { Box } from '@mui/material'
import { startCase, lowerCase } from 'lodash'
import { Commons } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const toTitleCase = (str: any) => {
  return startCase(lowerCase(str))
}

const columns = (onClickARCharactersDetail: (_row: IListARCharacters) => void): MRT_ColumnDef<IListARCharacters>[] => [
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
          onClickARCharactersDetail(row.original)
        }}
      >
        View
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: false,
    Cell: ({ cell }) => (
      <Box
        sx={{
          backgroundColor:
            cell.getValue<string>() === 'ACTIVE'
              ? '#eefbe5'
              : cell.getValue<string>() === 'INACTIVE'
              ? '#6e7081'
              : '#f3eada',
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'ACTIVE'
              ? '#72e128'
              : cell.getValue<string>() === 'INACTIVE'
              ? '#efeff0'
              : '#fdb528',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'ACTIVE' ? (
          <span>Active</span>
        ) : cell.getValue<string>() === 'INACTIVE' ? (
          <span>InActive</span>
        ) : cell.getValue<string>() === 'DRAFT' ? (
          <span>Draft</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'ACTIVE' },
      { text: 'InActive', value: 'INACTIVE' },
      { text: 'Draft', value: 'DRAFT' }
    ]
  },
  {
    accessorKey: 'name',
    header: 'Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'characterName',
    header: 'Assets',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'rewardType',
    header: 'Reward',
    Cell: ({ cell }) => (cell.getValue<string>() ? toTitleCase(cell.getValue<string>()) : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'rewardTypeValue',
    header: 'Amount',
    Cell: ({ cell, row }) =>
      row?.original?.rewardType === 'NO_REWARD' ? (
        <span>-</span>
      ) : row?.original?.rewardType === 'COINS' || row?.original?.rewardType === 'TOKEN' ? (
        Commons.numberSeparator(cell.getValue<string>())
      ) : (
        cell.getValue<string>()
      ),
    enableSorting: false
  }
]

export default columns
