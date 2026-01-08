import { Box, Link, Tooltip, IconButton } from '@mui/material'
import { DeleteOutlineOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'
import { MRT_ColumnDef } from 'material-react-table'
import { RowListPosNotification } from 'src/types'
import moment from 'moment'

export const columnsPosNotification = (
  onClickView: (_row: RowListPosNotification) => void,
  onClickDeleteRow: (_row: RowListPosNotification) => void,
  onClickOutletCount: (_row: RowListPosNotification) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<RowListPosNotification>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 20
  },
  {
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={theme => ({
          backgroundColor:
            cell.getValue<string>() === 'Active'
              ? '#eefbe5'
              : cell.getValue<string>() === 'Draft'
              ? '#f3eada'
              : cell.getValue<string>() === 'InActive'
              ? '#ffeae9'
              : theme.palette.error.main,
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'Active'
              ? '#72e128'
              : cell.getValue<string>() === 'Draft'
              ? '#fdb528'
              : cell.getValue<string>() === 'InActive'
              ? '#ff4d49'
              : '#fff',
          maxWidth: '13ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        })}
      >
        {cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>}
      </Box>
    )
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Delete Pos Notification'>
          <IconButton
            size='large'
            onClick={() => {
              onClickDeleteRow(row.original)
            }}
          >
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
        <Tooltip title='View Details'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickView(row.original)
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false
  },
  {
    accessorKey: 'name',
    header: 'Content Name'
  },
  {
    accessorKey: 'outletCount',
    header: 'Outlet Count',
    Cell: ({ row }) => (
      <Link sx={{ cursor: 'pointer', alignItems: 'flex-end' }} onClick={() => onClickOutletCount(row.original)}>
        {row.original.outletCount || 0}
      </Link>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorFn: row => `${moment(row.startDate).format('DD/MM/YYYY hh:mm A')}`,
    header: 'Start Date',
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorFn: row => `${moment(row.endDate).format('DD/MM/YYYY hh:mm A')}`,
    header: 'End Date'
  }
]
