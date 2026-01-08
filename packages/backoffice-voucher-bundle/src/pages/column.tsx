import { MRT_ColumnDef } from 'material-react-table'
import { IListVoucherBundle } from '../types'
import { Box } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (onClickCoinDetail: (_row: IListVoucherBundle) => void): MRT_ColumnDef<IListVoucherBundle>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <>
        <Box
          sx={theme => ({
            backgroundColor: theme.palette.primary.main,
            borderRadius: '16px',
            color: '#fff',
            maxWidth: '12ch',
            p: '0.25rem',
            px: '0.75rem',
            textAlign: 'center',
            alignItems: 'center',
            cursor: 'pointer'
          })}
          onClick={() => {
            onClickCoinDetail(row.original)
          }}
        >
          View
        </Box>
      </>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={{
          backgroundColor:
            cell.getValue<string>() === 'ACTIVE'
              ? '#eefbe5'
              : cell.getValue<string>() === 'INACTIVE'
              ? '#ffeae9'
              : '#f3eada',
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'ACTIVE'
              ? '#72e128'
              : cell.getValue<string>() === 'INACTIVE'
              ? '#ff4d49'
              : '#fdb528',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'ACTIVE' ? (
          <span>Active</span>
        ) : cell.getValue<string>() === 'INACTIVE' ? (
          <span>InActive</span>
        ) : cell.getValue<string>() === 'DRAFT' ? (
          <span>Draft</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'ACTIVE' },
      { text: 'InActive', value: 'INACTIVE' },
      { text: 'Draft', value: 'DRAFT' }
    ]
  },
  {
    accessorKey: 'bundleName',
    header: 'Voucher Bundle Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  // {
  //   header: 'Date From',
  //   Cell: ({ cell }) =>
  //     cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YYYY') : <span>-</span>,
  //   enableColumnFilter: false,
  //   enableSorting: false
  // },
  // {
  //   header: 'Date To',
  //   Cell: ({ cell }) =>
  //     cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YYYY') : <span>-</span>,
  //   enableColumnFilter: false,
  //   enableSorting: false
  // },
  {
    accessorKey: 'voucherCodes',
    header: 'Voucher ID',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'claim',
    header: 'Claim',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    enableSorting: false
  }
]

export default columns
