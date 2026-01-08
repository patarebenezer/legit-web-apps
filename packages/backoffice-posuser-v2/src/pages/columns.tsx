import { ReactNode } from 'react'
import { DeleteOutlineOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'
import { Box, Tooltip, IconButton } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IUser } from 'src/types'

export const columnsPosUserRole = (
  onClickPosUserRole: (_row: any) => void,
  onDeleteRowPosUserRoleDetail: (_row: any) => void,
  clickShowOutlet: (_row: any) => ReactNode,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IUser>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 20
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Delete Product'>
          <IconButton
            size='large'
            onClick={() => {
              onDeleteRowPosUserRoleDetail(row.original)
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
                onClickPosUserRole(row.original)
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
    accessorKey: 'isActive',
    header: 'Status',
    Cell: ({ cell }) => {
      return (
        <Box
          sx={{
            backgroundColor: cell.getValue<boolean>() ? '#eefbe5' : '#ffeae9',
            borderRadius: '16px',
            color: cell.getValue<boolean>() ? '#72e128' : '#ff4d49',
            maxWidth: '9ch',
            p: '0.25rem',
            textAlign: 'center',
            alignItems: 'center'
          }}
        >
          {cell.getValue<boolean>() ? 'Active' : 'InActive'}
        </Box>
      )
    },
    filterFn: 'equals',
    filterVariant: 'select'
  },
  {
    accessorKey: 'userName',
    header: 'Username'
  },
  {
    accessorKey: 'email',
    header: 'Email'
  },
  {
    accessorKey: 'name',
    header: 'employee name'
  },
  {
    header: 'Role',
    Cell: ({ row }) => {
      return row?.original?.roles?.length > 0 ? row?.original?.roles[0]?.name : '-'
    }
  },
  {
    accessorKey: 'outlets',
    accessorFn: row => (row.outlets ? row.outlets : '-'),
    header: 'outlet',
    Cell: ({ row }) => {
      return clickShowOutlet(row)
    }
  }
]
