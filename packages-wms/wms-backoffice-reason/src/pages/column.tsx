/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { EditOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListReason } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickReasonAction: (_row: IListReason, _action: string) => void,
  pageSize: number,
  pageIndex: number,
  isAccessManage: boolean
): MRT_ColumnDef<IListReason>[] => [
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
          <IconButton size='large' onClick={() => onClickReasonAction(row.original, 'detail')}>
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {isAccessManage && (
          <Tooltip title='Edit Reason'>
            <Box>
              <IconButton size='large' onClick={() => onClickReasonAction(row.original, 'edit')}>
                <EditOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        )}
      </Box>
    ),
    size: 10
  },
  {
    accessorKey: 'code',
    header: 'Reason Code',
    enableSorting: false
  },
  {
    accessorKey: 'name',
    header: 'Reason Name',
    enableColumnActions: true
  }
]

export default columns
