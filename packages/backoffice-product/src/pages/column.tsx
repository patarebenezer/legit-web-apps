import { MRT_ColumnDef } from 'material-react-table'
import { IListProduct } from '../types'
import { Box, Tooltip, IconButton, Link } from '@mui/material'
import { RemoveRedEyeOutlined, DeleteOutlineOutlined } from '@mui/icons-material'
import { CoreUtilsNumbro } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickProductDetail: (_row: IListProduct) => void,
  setOpenModalDelete: (_row: IListProduct) => void,
  visible: any
): MRT_ColumnDef<IListProduct>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip
          sx={{
            display: visible ? 'block' : 'none'
          }}
          title='Delete Product'
        >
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
                onClickProductDetail(row.original)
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
    accessorFn: row => (row.isActive ? 'true' : 'false'),
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={theme => ({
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
    accessorKey: 'productId',
    accessorFn: row => (row.productId ? row.productId : '-'),
    header: 'Product Id',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'productName',
    header: 'Product Name',
    accessorFn: row => (row.productName ? row.productName : '-'),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'productDetail',
    header: 'Product Detail',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'imageUrl',
    header: 'Image',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
          Link Image
        </Link>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false
  },
  {
    accessorKey: 'price',
    header: 'Price',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? (
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Box sx={{ paddingLeft: '37px' }}>Rp.</Box>{' '}
            <span>{CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())}</span>{' '}
          </Box>
        ) : (
          <span>-</span>
        )}
      </Box>
    )
  },
  {
    accessorKey: 'productGroup',
    header: 'Group',
    accessorFn: row => (row.productGroup ? row.productGroup : '-'),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'brandNames',
    header: 'Brand',
    accessorFn: row => (row.brandNames ? row.brandNames : '-'),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'outletNames',
    header: 'Outlet',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  // {
  //   accessorKey: 'templateName',
  //   accessorFn: row => (row.templateName ? row.templateName : '-'),
  //   header: 'Template Name',
  //   Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  // },
  {
    accessorKey: 'menuCategoriesOutlet',
    header: 'Menu Category (Outlet)',
    accessorFn: row => (row.menuCategoriesOutlet ? row.menuCategoriesOutlet : '-'),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'categoriesGeneral',
    header: 'Menu Category (General)',
    accessorFn: row => (row.categoriesGeneral ? row.categoriesGeneral : '-'),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'hasVariant',
    header: 'Variant',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<boolean>() === true ? <span>Yes</span> : <span>No</span>)
  },
  {
    accessorKey: 'preferences',
    header: 'Preference',
    accessorFn: row => (row.preferences ? row.preferences : '-'),
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
  // {
  //   accessorKey: 'label',
  //   header: 'Label',
  //   enableColumnFilter: false,
  //   Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  // }
]

export default columns
