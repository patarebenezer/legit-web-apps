import React from 'react'
import { MRT_ColumnDef } from 'material-react-table'
import { IListVariant } from '../types'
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
  setOpenModalEditVariant: (_row: IListVariant) => void,
  setOpenModalDelete: (_row: IListVariant) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IListVariant>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    enableColumnFilter: false,
    Cell: ({ row }) => (
      <Box sx={{ display: 'inline-flex', alignItems: 'center' }}>
        <Tooltip title='Delete Variant'>
          <IconButton size='large' onClick={() => setOpenModalDelete(row.original)}>
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
        <Tooltip title='View Variant'>
          <Box>
            <IconButton size='large' onClick={() => setOpenModalEditVariant(row.original)}>
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    size: 10,
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  },
  {
    accessorKey: 'isActive',
    accessorFn: row => (row.isActive ? 'true' : 'false'),
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={() => ({
          display: 'inline-flex',
          backgroundColor: cell.getValue<string>() === 'false' ? '#ffeae9' : '#eefbe5',
          borderRadius: '16px',
          color: cell.getValue<string>() === 'false' ? '#ff4d49' : '#72e128',
          maxWidth: '9ch',
          py: '0.25rem',
          px: '1rem',
          textAlign: 'center',
          alignItems: 'center'
        })}
      >
        {cell.getValue<string>() === 'true' ? 'Active' : 'InActive'}
      </Box>
    ),
    size: 10,
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  },
  {
    accessorKey: 'variantExternalId',
    header: 'Variant Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'variantName',
    header: 'Variant Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'variantShortName',
    header: 'Variant Short Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
