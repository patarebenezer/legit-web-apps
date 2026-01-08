/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { IListStockLocation } from '../types'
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
  setOpenModalEditDetails: (_row: IListStockLocation, action: string) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IListStockLocation>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10,
    enableSorting: false
  },
  {
    id: 'action',
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Edit Stock Location'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                setOpenModalEditDetails(row.original, 'edit')
              }}
            >
              <EditOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    size: 10,
    enableSorting: false
  },
  {
    accessorKey: 'warehouseTypeLocation',
    header: 'Location Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    id: 'warehouseTypeName',
    accessorKey: 'warehouseTypeName',
    header: 'Location Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnActions: true,
    enableSorting: true
  }
]

export default columns
