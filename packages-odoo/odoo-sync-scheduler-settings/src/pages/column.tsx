import { Button, Typography } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { ColumnFilterDropdown, ColumnFilterString } from 'src/components'
import { IListColumnScheduler } from 'src/types'

const columns = (ActionButton: (_row: any) => void): MRT_ColumnDef<IListColumnScheduler>[] => [
  {
    accessorKey: 'id',
    header: 'id',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableHiding: false
  },
  {
    accessorKey: 'method',
    header: 'Method',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Method' />
  },
  {
    accessorKey: 'at',
    header: 'Sync At',
    Cell: ({ cell }) => (cell.getValue<string>() !== '0' ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 5,
    muiTableHeadCellProps: {
      align: 'center'
    },
    muiTableBodyCellProps: {
      align: 'center'
    }
  },
  {
    accessorKey: 'minutes',
    header: 'Sync Every Minute',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableHiding: false
  },
  {
    accessorKey: 'hours',
    header: 'Sync Every hour',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableHiding: false
  },
  {
    header: 'Sync Every',
    Cell: ({ row }) =>
      row.original.hours !== 0 ? (
        row.original.hours
      ) : row.original.minutes !== 0 ? (
        row.original.minutes
      ) : (
        <span>-</span>
      ),
    muiTableHeadCellProps: {
      align: 'center'
    },
    muiTableBodyCellProps: {
      align: 'center'
    }
  },
  {
    header: 'Type Time',
    Cell: ({ row }) => (row.original.hours !== 0 ? 'hours' : row.original.minutes !== 0 ? 'minutes' : <span>-</span>),
    size: 30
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
    ),
    size: 100
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <>
        <Button
          color='primary'
          variant='contained'
          size='small'
          onClick={() => {
            ActionButton(row.original)
          }}
          sx={{ backgroundColor: '#b95b8c', color: '#fff', ':hover': { backgroundColor: '#a02866' } }}
        >
          <div style={{ color: 'white' }}>Edit</div>
        </Button>
      </>
    ),
    muiTableHeadCellProps: {
      align: 'center'
    },
    muiTableBodyCellProps: {
      align: 'center'
    }
  }
]

export default columns
