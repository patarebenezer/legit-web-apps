/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { DeleteOutlineOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListItemWarehouse } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickProductCodeEdit: (_row: IListItemWarehouse, _action: string) => void,
  pageIndex: number,
  pageSize: number,
  canManage: boolean
): MRT_ColumnDef<IListItemWarehouse>[] => [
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
              onClickProductCodeEdit(row.original, 'detail')
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {canManage ? (
          <Tooltip title='Delete Items Warehouse'>
            <IconButton
              size='large'
              onClick={() => {
                onClickProductCodeEdit(row.original, 'delete')
              }}
            >
              <DeleteOutlineOutlined />
            </IconButton>
          </Tooltip>
        ) : null}
      </Box>
    )
  },
  {
    accessorKey: 'productCode',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'productName',
    header: 'Item Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnActions: true
  },
  {
    enableSorting: false,
    accessorKey: 'qtyUnit',
    header: 'UOM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    enableSorting: false,
    accessorKey: 'masterWarehouseCode',
    header: 'WH Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    enableSorting: false,
    accessorKey: 'masterWarehouseName',
    header: 'WH Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    enableSorting: false,
    accessorKey: 'averagePrice',
    header: 'Price Unit'
  },
  {
    enableSorting: false,
    accessorKey: 'currentSOH',
    header: 'Stock On Hand'
  },
  {
    enableSorting: false,
    accessorKey: 'parStock',
    header: 'Par Stock'
  }
]

export default columns
