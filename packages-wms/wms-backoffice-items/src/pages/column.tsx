/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { RemoveRedEyeOutlined, EditOutlined } from '@mui/icons-material'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListItems } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickItemsEdit: (_row: IListItems, _actions: string) => void,
  canManage: boolean
): MRT_ColumnDef<IListItems>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='View Details'>
          <IconButton
            size='large'
            onClick={() => {
              onClickItemsEdit(row.original, 'detail')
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
                  onClickItemsEdit(row.original, 'edit')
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
    accessorKey: 'itemCode',
    header: 'Item Code',
    enableSorting: false
  },
  {
    accessorKey: 'productName',
    header: 'Item Name',
    enableColumnActions: true
  },
  {
    accessorKey: 'baseUnitOfMeasureValue',
    header: 'UOM',
    enableSorting: false
  },
  {
    accessorKey: 'source',
    header: 'Source',
    enableSorting: false,
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'PURCHASED', value: 'PURCHASED' },
      { text: 'MANUFACTURED', value: 'MANUFACTURED' }
    ]
  },
  {
    enableSorting: false,
    accessorKey: 'productCode',
    header: 'Product Code'
  }
]

export default columns
