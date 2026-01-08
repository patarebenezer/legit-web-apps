import { DeleteOutlineOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'
import { Box, Tooltip, IconButton, Link } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IPaymentMethod } from 'src/types'

export const columnsPaymentMethod = (
  onClickPaymentMethod: (_row: IPaymentMethod) => void,
  onDeleteRowPaymentMethodDetail: (_row: IPaymentMethod) => void,
  onClickOutletCount: (_row: IPaymentMethod) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IPaymentMethod>[] => [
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
              onDeleteRowPaymentMethodDetail(row.original)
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
                onClickPaymentMethod(row.original)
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
          {cell.getValue<boolean>() ? 'Active' : 'InActive'}
        </Box>
      )
    },
    filterFn: 'equals',
    filterVariant: 'select'
  },
  {
    accessorKey: 'paymentMethodTypeName',
    header: 'Payment method type'
  },
  {
    accessorKey: 'paymentMethodName',
    header: 'Payment method Name'
  },
  {
    accessorKey: 'paymentMethodCode',
    header: 'Payment method code'
  },
  {
    accessorKey: 'totalOutlet',
    accessorFn: row => (row.totalOutlet ? row.totalOutlet : '-'),
    header: 'Outlet Count',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <Link sx={{ cursor: 'pointer' }} onClick={() => onClickOutletCount(row.original)}>
          {cell.getValue<string>()}
        </Link>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'merchantDiscountRate',
    header: 'Merchant discount rate (%)',
    size: 300
  }
]
