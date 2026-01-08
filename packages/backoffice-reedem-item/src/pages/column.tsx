import { MRT_ColumnDef } from 'material-react-table'
import { IListReedemItem } from '../types'
import { Box } from '@mui/material'
import moment from 'moment'
import { CoreUtilsNumbro } from '@backoffice/utils'

const columns = (
  onClickNotificationDetail: (_row: IListReedemItem) => void,
  onClickShowMenuPrice: (row: IListReedemItem) => void
): MRT_ColumnDef<IListReedemItem>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box
        sx={theme => ({
          backgroundColor: theme.palette.primary.main,
          borderRadius: '16px',
          color: '#fff',
          maxWidth: '12ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center',
          cursor: 'pointer'
        })}
        onClick={() => {
          onClickNotificationDetail(row.original)
        }}
      >
        View
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  // {
  //   accessorKey: 'status',
  //   header: 'Status',
  //   Cell: ({ cell }) => (
  //     <Box
  //       sx={{
  //         backgroundColor: cell.getValue<string>() === 'ACTIVE' ? '#eefbe5' : '#ffeae9',
  //         borderRadius: '16px',
  //         color: cell.getValue<string>() === 'ACTIVE' ? '#72e128' : '#ff4d49',
  //         maxWidth: '9ch',
  //         p: '0.25rem',
  //         textAlign: 'center',
  //         alignItems: 'center'
  //       }}
  //     >
  //       {cell.getValue<string>() === 'ACTIVE' ? (
  //         <span>Active</span>
  //       ) : cell.getValue<string>() === 'INACTIVE' ? (
  //         <span>InActive</span>
  //       ) : (
  //         <span>-</span>
  //       )}
  //     </Box>
  //   ),
  //   filterFn: 'equals',
  //   filterVariant: 'select',
  //   filterSelectOptions: [
  //     { text: 'Active', value: 'ACTIVE' },
  //     { text: 'InActive', value: 'INACTIVE' }
  //   ],
  //   enableSorting: false
  // },
  // {
  //   accessorKey: 'brandName',
  //   header: 'Brand',
  //   Cell: ({ cell }) =>
  //     cell.getValue<string>() ? (
  //       cell.getValue<string>()
  //     ) : cell.getValue<string>() === '' ? (
  //       <span>All</span>
  //     ) : (
  //       <span>-</span>
  //     ),
  //   enableSorting: false
  // },
  {
    accessorKey: 'id',
    header: 'Voucher ID',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'productName',
    header: 'Product Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'price',
    header: 'Price',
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
    ),
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    header: 'price using fooma coins',
    Cell: ({ row }) => (
      <Box
        onClick={() => onClickShowMenuPrice(row.original)}
        sx={{
          backgroundColor: '#e5f8fe',
          borderRadius: '16px',
          color: '#50d1fa',
          p: '0.25rem',
          textAlign: 'center',
          cursor: 'pointer',
          alignItems: 'center'
        }}
      >
        See All Prices Per Tier
      </Box>
    ),
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  },
  {
    accessorFn: row => `${row.usageFrom}/${row.usageTo}`,
    header: 'Usage',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    accessorFn: row => `${moment(row.startDate).format('DD/MM/YYYY HH:mm:ss')}`,
    header: 'Start Date',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorFn: row => `${moment(row.endDate).format('DD/MM/YYYY HH:mm:ss')}`,
    header: 'End Date',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    enableSorting: false
  }
]

export default columns
