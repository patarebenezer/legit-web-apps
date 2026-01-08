import { DeleteOutlineOutlined } from '@mui/icons-material'
import { Box, IconButton, Tooltip } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListVariantCategory } from '../types'
// import { Box, MenuItem, Select } from '@mui/material'
// import { CoreUtilsNumbro } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsVariantCategory = (
  onRemoveVariantCategory: (_row: IListVariantCategory) => void
): MRT_ColumnDef<IListVariantCategory>[] => [
  {
    accessorKey: 'variantCategoryName',
    accessorFn: row => (row?.variantCategoryName ? row?.variantCategoryName : ''),
    header: 'Variant Category Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'variantCategoryCode',
    header: 'Variant Category Code',
    accessorFn: row => (row?.variantCategoryCode ? row?.variantCategoryCode : ''),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'minQty',
    header: 'Min Quantity',
    accessorFn: row => (row?.minQty ? row?.minQty : ''),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'maxQty',
    header: 'Max Quantity',
    accessorFn: row => (row?.maxQty ? row?.maxQty : ''),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'notes',
    header: 'Notes',
    accessorFn: row => (row?.notes ? row?.notes : ''),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    header: 'Remove',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Remove Variant Category'>
          <IconButton size='large' onClick={() => onRemoveVariantCategory(row.original)}>
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false
  }
]

export default columnsVariantCategory
