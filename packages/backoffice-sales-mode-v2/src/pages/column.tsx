import React from 'react'
import { MRT_ColumnDef } from 'material-react-table'
import { IListSaleMode } from '../types'
import { DeleteOutlineOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'
import { Box, IconButton, Tooltip } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  setOpenModalEditSalesMode: (_row: IListSaleMode) => void,
  setOpenModalDelete: (_row: IListSaleMode) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IListSaleMode>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 20
  },
  {
    header: 'Action',
    enableColumnFilter: false,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Delete Variant'>
          <IconButton size='large' onClick={() => setOpenModalDelete(row.original)}>
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
        <Tooltip title='View Variant'>
          <Box>
            <IconButton size='large' onClick={() => setOpenModalEditSalesMode(row.original)}>
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    )
  },
  {
    accessorKey: 'isActive',
    accessorFn: row => (row.isActive ? 'true' : 'false'),
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={() => ({
          backgroundColor: cell.getValue<string>() === 'false' ? '#ffeae9' : '#eefbe5',
          borderRadius: '16px',
          color: cell.getValue<string>() === 'false' ? '#ff4d49' : '#72e128',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        })}
      >
        {cell.getValue<string>() === 'true' ? 'Active' : 'InActive'}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'true' },
      { text: 'InActive', value: 'false' }
    ]
  },
  {
    accessorKey: 'salesModeName',
    header: 'Sales Mode',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
