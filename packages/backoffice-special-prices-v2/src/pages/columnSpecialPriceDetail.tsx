import { ReactNode } from 'react'
import { DeleteOutlineOutlined } from '@mui/icons-material'
import { Box, IconButton, Tooltip } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IResponseListMenubyMenuTemplate } from '../types'
import { CoreUtilsNumbro } from '@backoffice/utils'
// import { Box, MenuItem, Select } from '@mui/material'
// import { CoreUtilsNumbro } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsSpecialPriceDetail = (
  onRemoveData: (_idx: number) => void,
  listMenu: (_idx: number) => ReactNode,
  inputSpecialPrice: (_idx: number) => ReactNode,
  inputMaxUsage: (_idx: number) => ReactNode
): MRT_ColumnDef<IResponseListMenubyMenuTemplate>[] => [
  {
    header: 'Remove',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Remove Variant Category'>
          <IconButton size='small' onClick={() => onRemoveData(row.index)}>
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    size: 10
  },
  {
    accessorKey: 'productName',
    header: 'Menu Name',
    Cell: ({ row }) => listMenu(row.index),
    enableColumnFilter: false,
    size: 400
  },
  {
    accessorKey: 'productShortName',
    header: 'Menu Short Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'menuCode',
    header: 'Menu Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'category',
    header: 'Menu Category',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'categoryDetail',
    header: 'Menu Category Detail',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'price',
    header: 'Price',
    Cell: ({ cell }) => <span>Rp {CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())}</span>,
    enableColumnFilter: false
  },
  {
    accessorKey: 'specialPrice',
    header: 'Special price',
    Cell: ({ row }) => inputSpecialPrice(row.index),
    enableColumnFilter: false
  },
  {
    accessorKey: 'maxUsage',
    header: 'Max Usage Per User',
    Cell: ({ row }) => inputMaxUsage(row.index),
    enableColumnFilter: false
  }
]

export default columnsSpecialPriceDetail
