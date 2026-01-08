/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { EditOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'

/* Third Party Imports */
import { formatSentence } from 'src/utils'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListWarehouse } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickWarehouseAction: (_row: IListWarehouse, _action: string) => void,
  pageIndex: number,
  pageSize: number,
  canManage: boolean
): MRT_ColumnDef<IListWarehouse>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 50,
    enableResizing: false,
    enableSorting: false
  },
  {
    header: 'Action',
    enableResizing: false,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='View Details'>
          <IconButton
            size='large'
            onClick={() => {
              onClickWarehouseAction(row.original, 'detail')
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {canManage ? (
          <Tooltip title='Edit Warehouse'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickWarehouseAction(row.original, 'edit')
                }}
              >
                <EditOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        ) : null}
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'sitesCode',
    header: 'Sites Code',
    enableResizing: false,
    enableSorting: false
  },
  {
    accessorKey: 'managementCode',
    header: 'Management Code',
    enableResizing: false,
    enableSorting: false
  },
  {
    accessorKey: 'brandCode',
    header: 'Brand Code',
    enableResizing: false,
    enableSorting: false
  },
  {
    accessorKey: 'masterWarehouseCode',
    header: 'Warehouse Code',
    enableResizing: false,
    enableSorting: false
  },
  {
    accessorKey: 'masterWarehouseName',
    header: 'Warehouse Name',
    enableResizing: false,
    enableColumnActions: true
  },
  {
    accessorKey: 'masterWarehouseAddress',
    header: 'Address',
    Cell: ({ cell }) => cell.getValue<string>() || '-',
    enableResizing: true,
    size: 150,
    minSize: 150,
    enableSorting: false
  },
  {
    accessorKey: 'persona',
    enableResizing: false,
    Cell: ({ cell }) => formatSentence(cell.getValue<'OUTLET' | 'WAREHOUSE'>()),
    header: 'Type',
    enableSorting: false
  }
]

export default columns
