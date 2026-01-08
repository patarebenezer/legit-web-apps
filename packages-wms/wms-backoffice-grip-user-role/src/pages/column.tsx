/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { IListUserRole } from '../types'
import { EditOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'
import { Box, Tooltip, IconButton } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickUserRoleAction: (_row: IListUserRole, action: string) => void,
  pageIndex: number,
  pageSize: number,
  canManage: boolean
): MRT_ColumnDef<IListUserRole>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='View Details'>
          <IconButton
            size='large'
            onClick={() => {
              onClickUserRoleAction(row.original, 'detail')
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {canManage ? (
          <Tooltip title='Edit User Role'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickUserRoleAction(row.original, 'edit')
                }}
              >
                <EditOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        ) : null}
      </Box>
    )
  },
  {
    accessorKey: 'name',
    header: 'User Role'
  },
  {
    id: 'status',
    accessorFn: originalRow => (originalRow.isActive ? 'Active' : 'Inactive'),
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'ACTIVE' },
      { text: 'Inactive', value: 'INACTIVE' }
    ]
  }
]

export default columns
