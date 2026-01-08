import { DeleteOutlineOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'
import { Box, Tooltip, IconButton } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { ReactNode } from 'react'
import { IListMenuCategory, IMenuCategoryDetail } from 'src/types'

export const columnsMenuCategory = (
  onClickMenuCategory: (_row: IListMenuCategory) => void,
  onDeleteRowMenuCategoryDetail: (_row: IListMenuCategory) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IListMenuCategory>[] => [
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
              onDeleteRowMenuCategoryDetail(row.original)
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
                onClickMenuCategory(row.original)
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false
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
    accessorKey: 'name',
    header: 'Menu Category'
  },
  {
    accessorKey: 'foomaName',
    header: 'Menu Category ON FOOMA',
    size: 300
  },
  {
    accessorKey: 'code',
    header: 'Menu Category Code'
  }
]

export const columnsMenuCategoryDetail = (
  // eslint-disable-next-line unused-imports/no-unused-vars
  onDeleteRowMenuCategoryDetail: (_row: IMenuCategoryDetail, index: number) => void,
  inputCategoryDetailName: (_idx: number) => ReactNode,
  inputCategoryDetailNameOnFooma: (_idx: number) => ReactNode,
  inputCategoryDetailCode: (_idx: number) => ReactNode,
  inputMaxOrderQty: (_idx: number) => ReactNode,
  listThemeColor: (_idx: number) => ReactNode
): MRT_ColumnDef<IMenuCategoryDetail>[] => {
  return [
    {
      header: 'Action',
      Cell: ({ row }) => {
        return (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Tooltip title='Delete Product'>
              <IconButton
                size='large'
                onClick={() => {
                  onDeleteRowMenuCategoryDetail(row.original, row.index)
                }}
              >
                <DeleteOutlineOutlined />
              </IconButton>
            </Tooltip>
          </Box>
        )
      },
      enableColumnFilter: false,
      size: 50
    },
    {
      accessorKey: 'name',
      header: 'Menu Category Detail Name',
      size: 250,
      enableColumnFilter: false,
      Cell: ({ row }) => inputCategoryDetailName(row.index)
    },
    {
      accessorKey: 'nameOnFooma',
      header: 'Menu Category Detail On FOOMA',
      size: 280,
      enableColumnFilter: false,
      Cell: ({ row }) => inputCategoryDetailNameOnFooma(row.index)
    },
    {
      accessorKey: 'code',
      header: 'Menu Category Detail Code',
      size: 280,
      enableColumnFilter: false,
      Cell: ({ row }) => inputCategoryDetailCode(row.index)
    },
    {
      accessorKey: 'maxOrderQty',
      header: 'Max Order QTY',
      size: 150,
      enableColumnFilter: false,
      Cell: ({ row }) => inputMaxOrderQty(row.index)
    },
    {
      accessorKey: 'themeColorName',
      header: 'Theme Category Detail',
      size: 230,
      enableColumnFilter: false,
      Cell: ({ row }) => listThemeColor(row.index)
    }
  ]
}
