import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnReason } from '../../types'
import { Button, Typography } from '@mui/material'
import { ColumnFilterDropdown, ColumnFilterString } from 'src/components'

const columns = (ActionButton: (_row: IListColumnReason) => void): MRT_ColumnDef<IListColumnReason>[] => [
  {
    accessorKey: 'id',
    header: 'id',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    enableHiding: false
  },
  {
    accessorKey: 'code',
    header: 'Reason Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Reason Code' />
  },
  {
    accessorKey: 'coa',
    header: 'Account Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Account Code' />
  },
  {
    accessorKey: 'reason',
    header: 'Account Description',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Account Description' />
  },
  {
    accessorKey: 'active',
    header: 'Active',
    Cell: ({ cell }) => (
      <Typography
        variant='body2'
        fontWeight={600}
        color={cell.getValue<boolean>() === true ? '#5cb85c' : 'red'}
        sx={{ cursor: 'default' }}
      >
        {cell.getValue<boolean>() === true ? 'Active' : 'Inactive'}
      </Typography>
    ),
    Filter: ({ column }) => (
      <ColumnFilterDropdown options={['Active', 'Inactive']} column={column} placeholder='Filter by Active' />
    )
  },
  {
    header: 'Action',
    size: 100,
    Cell: ({ row }) => (
      <Button
        color='inherit'
        variant='contained'
        size='small'
        onClick={() => {
          ActionButton(row.original)
        }}
        sx={{ backgroundColor: '#b95b8c', color: '#fff', ':hover': { backgroundColor: '#a02866' } }}
      >
        <div style={{ color: 'white' }}>Edit</div>
      </Button>
    )
  }
]

export default columns
