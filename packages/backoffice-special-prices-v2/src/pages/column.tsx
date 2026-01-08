import { MRT_ColumnDef } from 'material-react-table'
import { IListSpecialPrice } from '../types'
import { Box, Tooltip, IconButton, Link } from '@mui/material'
import { DeleteOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickDetail: (_row: IListSpecialPrice) => void,
  onClickDelete: (_row: IListSpecialPrice) => void,
  onClickOutletCount: (_row: IListSpecialPrice) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IListSpecialPrice>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Delete'>
          <IconButton
            size='large'
            onClick={() => {
              onClickDelete(row.original)
            }}
          >
            <DeleteOutlined />
          </IconButton>
        </Tooltip>
        <Tooltip title='View Details'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickDetail(row.original)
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
    accessorKey: 'active',
    accessorFn: row => (row.active ? 'true' : 'false'),
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={() => ({
          backgroundColor: cell.getValue<string>() === 'false' ? '#ffeae9' : '#eefbe5',
          borderRadius: '16px',
          color: cell.getValue<string>() === 'false' ? '#ff4d49' : '#72e128',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        })}
      >
        {cell.getValue<string>() === 'true' ? 'Active' : 'InActive'}
      </Box>
    )
  },
  {
    accessorKey: 'startDate',
    accessorFn: row => (row.startDate ? row.startDate : '-'),
    header: 'Start Date',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'endDate',
    accessorFn: row => (row.endDate ? row.endDate : '-'),
    header: 'End Date',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'menuTemplate',
    accessorFn: row => (row.menuTemplate ? row.menuTemplate : '-'),
    header: 'Menu Template Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'outletCount',
    accessorFn: row => (row.outletCount ? row.outletCount : '-'),
    header: 'Outlet Count',
    Cell: ({ row }) =>
      row.original.outletCount ? (
        <Link sx={{ cursor: 'pointer' }} onClick={() => onClickOutletCount(row.original)}>
          {row.original.outletCount}
        </Link>
      ) : (
        <span>-</span>
      )
  }
]

export default columns
