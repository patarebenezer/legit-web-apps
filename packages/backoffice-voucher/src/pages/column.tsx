import { MRT_ColumnDef } from 'material-react-table'
import { IListVoucher } from '../types'
import { Box, Link } from '@mui/material'
import { CoreUtilsNumbro } from '@backoffice/utils'
import { startCase, lowerCase, camelCase } from 'lodash'
/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const buttonActionStyle = (theme: any, color: 'MAIN' | 'SECONDARY', size: 'MEDIUM' | 'LARGE') => {
  const bgColor = {
    MAIN: theme.palette.primary.main,
    SECONDARY: theme.palette.secondary.main
  }
  const width = {
    MEDIUM: '12ch',
    LARGE: '15ch'
  }
  return {
    backgroundColor: bgColor[color],
    borderRadius: '16px',
    color: '#fff',
    py: '4px',
    px: '11px',
    maxWidth: width[size],
    textAlign: 'center',
    alignItems: 'center',
    cursor: 'pointer'
  }
}

const toTitleCase = (str: any) => {
  return startCase(lowerCase(str))
}

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ').toUpperCase()
}

const columns = (
  onClickCoinDetail: (_row: IListVoucher) => void,
  onExportFileEVoucher: (_row: IListVoucher) => void,
  onClickDuplicateData: (_row: IListVoucher) => void,
  isExportLoading: boolean,
  visible: any
): MRT_ColumnDef<IListVoucher>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', gap: '10px' }}>
        <Box
          sx={theme => buttonActionStyle(theme, 'MAIN', 'MEDIUM')}
          onClick={() => {
            onClickCoinDetail(row.original)
          }}
        >
          View Details
        </Box>
        {(visible && row.original.eVoucher) ||
        (visible && row.original.isHidden && row.original.valueHidden === 'UNIQUE') ? (
          <Box
            sx={theme =>
              isExportLoading
                ? buttonActionStyle(theme, 'SECONDARY', 'LARGE')
                : buttonActionStyle(theme, 'MAIN', 'LARGE')
            }
            onClick={() => {
              isExportLoading ? {} : onExportFileEVoucher(row.original)
            }}
          >
            {isExportLoading ? 'Loading Export' : 'Export Vouchers'}
          </Box>
        ) : (
          <span></span>
        )}
      </Box>
    ),
    enableColumnFilter: false,
    size: 300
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
        {cell.getValue<string>() ? <span>{toTitleCase(cell.getValue<string>())}</span> : <span>-</span>}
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
    accessorKey: 'voucherId',
    header: 'Voucher Id',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'voucherName',
    header: 'Voucher Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'rewards',
    header: 'Rewards',
    enableColumnFilter: false,
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        row.original.rewardBaseOn === 'PERCENTAGE' ? (
          `${cell.getValue<string>()} %`
        ) : (
          CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())
        )
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'voucherType',
    header: 'Voucher Type',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <span>{toTitleCase(toPascalCase(cell.getValue<string>()))}</span> : <span>-</span>,
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'First Transaction', value: 'FIRST_TRANSACTION' },
      { text: 'Transaction', value: 'TRANSACTION' },
      { text: 'Bundle', value: 'BUNDLE' }
    ]
  },
  {
    accessorKey: 'voucherQuota',
    header: 'Kuota Voucher',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>-</span>}
      </Box>
    )
  },
  {
    accessorKey: 'transactionType',
    header: 'Transaction Type',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <span>{toTitleCase(toPascalCase(cell.getValue<string>()))}</span> : <span>-</span>,
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Dine In', value: 'DINE_IN' },
      { text: 'Delivery', value: 'DELIVERY' },
      { text: 'Pickup', value: 'TAKE_AWAY' },
      { text: 'Ongkir', value: 'ONGKIR' },
      { text: 'Dine In & Pickup', value: 'DINE_IN_TAKE_AWAY' },
      { text: 'Dine In & Delivery', value: 'DINE_IN_DELIVERY' },
      { text: 'Delivery & Pickup', value: 'DELIVERY_TAKE_AWAY' },
      { text: 'Dine In, Delivery & Pickup', value: 'DINE_IN_DELIVERY_TAKE_AWAY' }
    ]
  },
  {
    accessorKey: 'minTransaction',
    header: 'Min Transaction',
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
    accessorKey: 'used',
    header: 'Used',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <span>{toTitleCase(cell.getValue<string>())}</span> : <span>-</span>,
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Once', value: 'ONCE' },
      { text: 'Once Birthday', value: 'ONCE_BIRTHDAY' },
      { text: 'Infinite', value: 'INFINITE' },
      { text: 'Daily', value: 'DAILY' }
    ]
  },
  {
    accessorFn: row => `${row.expiredDays} Days`,
    header: 'Expired Days',
    enableColumnFilter: false,
    Cell: ({ cell }) => {
      return cell.getValue<string>() ? (
        cell.getValue<string>() === 'null Days' ? (
          '-'
        ) : (
          cell.getValue<string>()
        )
      ) : (
        <span>-</span>
      )
    }
  },
  {
    accessorKey: 'imageUrl',
    header: 'Image',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
          Link Image
        </Link>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'duplicate',
    header: 'Duplicate',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ row }) => (
      <Box
        sx={theme => buttonActionStyle(theme, 'MAIN', 'MEDIUM')}
        onClick={() => {
          onClickDuplicateData(row.original)
        }}
      >
        Duplicate
      </Box>
    )
  }
]

export default columns
