/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { IListWarehousePersona } from '../types'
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
  onClickPersonaAction: (_row: IListWarehousePersona) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IListWarehousePersona>[] => [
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
        <Tooltip title='Edit Warehouse Type'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickPersonaAction(row.original)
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
    accessorKey: 'warehousePersonaCode',
    header: 'Warehouse Type Code',
    enableSorting: false
  },
  {
    accessorKey: 'warehousePersonaName',
    header: 'Warehouse Type Name',
    enableColumnActions: true
  }
]

export default columns
