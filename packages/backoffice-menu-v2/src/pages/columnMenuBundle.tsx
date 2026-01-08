import { ReactNode } from 'react'
import { DeleteOutlineOutlined } from '@mui/icons-material'
import { Box, IconButton, Tooltip } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListMenuBundle } from '../types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsMenuBundle = (
  onRemoveMenuBundle: (_row: IListMenuBundle) => void,
  listMenu: (_idx: number) => ReactNode,
  inputQuantity: (_idx: number) => ReactNode
): MRT_ColumnDef<IListMenuBundle>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Remove Menu'>
          <IconButton size='large' onClick={() => onRemoveMenuBundle(row.original)}>
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    size: 50,
    enableColumnFilter: false
  },
  {
    accessorKey: 'quantity',
    header: 'Quantity',
    Cell: ({ row }) => inputQuantity(row.index),
    enableColumnFilter: false
  },
  {
    accessorKey: 'productName',
    header: 'Menu Name',
    Cell: ({ row }) => listMenu(row.index),
    size: 400,
    enableColumnFilter: false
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
  }
]

export default columnsMenuBundle
