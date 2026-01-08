/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { RemoveRedEyeOutlined, EditOutlined } from '@mui/icons-material'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListNonInventoryItem } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickAction: (_row: IListNonInventoryItem, _action: string) => void,
  pageIndex: number,
  pageSize: number,
  canManage: boolean
): MRT_ColumnDef<IListNonInventoryItem>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    size: 10,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='View Details'>
          <IconButton
            size='large'
            onClick={() => {
              onClickAction(row.original, 'detail')
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {canManage ? (
          <Tooltip title='Edit Items'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickAction(row.original, 'edit')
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
    accessorKey: 'code',
    header: 'Item Code',
    enableSorting: false
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Item Name',
    enableColumnActions: true
  },
  {
    accessorKey: 'unitOfMeasure.name',
    header: 'UOM',
    enableSorting: false
  },
  {
    accessorKey: 'productCode',
    header: 'Product Code',
    enableSorting: false
  },
  {
    accessorKey: 'unitCost',
    header: 'Unit Cost',
    enableSorting: false
  }
]

export default columns
