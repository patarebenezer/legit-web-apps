/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { IListManagementCenter } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { EditOutlined } from '@mui/icons-material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickManagementAction: (_row: IListManagementCenter) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IListManagementCenter>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    id: 'action',
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Edit Management Center'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickManagementAction(row.original)
              }}
            >
              <EditOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    size: 10,
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'managementCode',
    header: 'Management Code',
    enableSorting: false
  },
  {
    accessorKey: 'managementName',
    header: 'Management Name',
    enableColumnActions: true
  }
]

export default columns
