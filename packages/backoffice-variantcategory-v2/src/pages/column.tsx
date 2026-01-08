import { MRT_ColumnDef } from 'material-react-table'
import { Box, Tooltip, IconButton } from '@mui/material'
import { RemoveRedEyeOutlined, DeleteOutlineOutlined } from '@mui/icons-material'
import { IListVariants, IListVariantsEdit } from 'src/types'
import { ReactNode } from 'react'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

export const columnsVariantCategory = (
  // onClickProductDetail: (_row: IListProduct) => void,
  setOpenModalDelete: (_row: any) => void,
  onClickVariantCategoryDetail: (_row: any) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<any>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 20
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Delete Product'>
          <IconButton
            size='large'
            onClick={() => {
              setOpenModalDelete(row.original)
            }}
          >
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
        <Tooltip title='View Details'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickVariantCategoryDetail(row.original)
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    size: 70
  },
  {
    accessorKey: 'isActive',
    header: 'Status',
    Cell: ({ cell }) => {
      return (
        <Box
          sx={{
            backgroundColor: cell.getValue<boolean>() ? '#eefbe5' : '#ffeae9',
            borderRadius: '16px',
            color: cell.getValue<boolean>() ? '#72e128' : '#ff4d49',
            maxWidth: '9ch',
            p: '0.25rem',
            textAlign: 'center',
            alignItems: 'center'
          }}
        >
          {cell.getValue<boolean>() ? 'Active' : 'Inactive'}
        </Box>
      )
    },
    filterFn: 'equals',
    filterVariant: 'select'
  },
  {
    accessorKey: 'variantCategoryName',
    header: 'Variant Category Name',
    size: 250
  },
  {
    accessorKey: 'variantCategoryCode',
    header: 'Variant Category Code',
    size: 250
  },
  {
    accessorKey: 'minQty',
    accessorFn: row => (row.minQty !== '' ? row.minQty : '-'),
    header: 'Minimal QTY',
    Cell: ({ cell }) => (cell.getValue<string>() !== '' ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'maxQty',
    header: 'Maximal QTY',
    accessorFn: row => (row.maxQty !== '' ? row.maxQty : '-'),
    Cell: ({ cell }) => (cell.getValue<string>() !== '' ? cell.getValue<string>() : <span>-</span>)
  }
]

export const columnVariant = (
  onDeleteRowVariant: any,
  inputVariantPrice: (_idx: number) => ReactNode,
  inputVariantCode: (_idx: number) => ReactNode,
  inputVariantName: (_idx: number) => ReactNode,
  checkboxDefaultItem: (_idx: number) => ReactNode
): MRT_ColumnDef<IListVariants>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Delete Product'>
          <IconButton
            size='large'
            onClick={() => {
              onDeleteRowVariant(row.original, row.index)
            }}
          >
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    size: 70,
    enableEditing: false
  },
  {
    accessorKey: 'variantName',
    header: 'Variant Name',
    size: 200,
    Cell: ({ row }) => inputVariantName(row.index)
  },
  {
    accessorKey: 'variantCode',
    header: 'Variant Code',
    size: 200,
    Cell: ({ row }) => inputVariantCode(row.index)
  },
  {
    accessorKey: 'variantPrice',
    header: 'Variant Price',
    size: 200,
    Cell: ({ row }) => inputVariantPrice(row.index)
  },
  {
    accessorKey: 'defaultItem',
    header: 'Default Item',
    size: 50,
    Cell: ({ row }) => checkboxDefaultItem(row.index)
  }
]

export const columnVariantEdit = (
  onDeleteRowVariant: any,
  inputVariantPrice: (_idx: number) => ReactNode,
  inputVariantCode: (_idx: number) => ReactNode,
  inputVariantName: (_idx: number) => ReactNode,
  checkboxDefaultItem: (_idx: number) => ReactNode
): MRT_ColumnDef<IListVariantsEdit>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Delete Product'>
          <IconButton
            size='large'
            onClick={() => {
              onDeleteRowVariant(row.original, row.index)
            }}
          >
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    size: 70,
    enableEditing: false
  },
  {
    accessorKey: 'variantName',
    header: 'Variant Name',
    size: 200,
    Cell: ({ row }) => inputVariantName(row.index)
  },
  {
    accessorKey: 'variantCode',
    header: 'Variant Code',
    size: 200,
    Cell: ({ row }) => inputVariantCode(row.index)
  },
  {
    accessorKey: 'price',
    header: 'Variant Price',
    size: 200,
    Cell: ({ row }) => inputVariantPrice(row.index)
  },
  {
    accessorKey: 'isDefault',
    header: 'Default Item',
    size: 50,
    Cell: ({ row }) => checkboxDefaultItem(row.index)
  }
]
