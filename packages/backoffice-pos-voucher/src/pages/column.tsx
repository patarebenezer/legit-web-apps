import { MRT_ColumnDef } from 'material-react-table'
import { IListPOSVoucher } from '../types'
import { Box } from '@mui/material'
import { CoreUtilsNumbro } from '@backoffice/utils'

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

const columns = (
  onClickVoucherDetail: (_row: IListPOSVoucher) => void,
  onExportFileEVoucher: (_row: IListPOSVoucher) => void,
  isExportLoading: boolean,
  visible: any
): MRT_ColumnDef<IListPOSVoucher>[] => [
  {
    header: 'Action',
    enableColumnFilter: false,
    Cell: ({ row }) => (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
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
              onClickVoucherDetail(row.original)
            }}
          >
            View
          </Box>
          {visible && row.original.status !== 'DRAFT' ? (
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
      </>
    )
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: false,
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
    accessorKey: 'voucherId',
    header: 'Voucher ID',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'voucherName',
    header: 'Voucher Name',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'eventName',
    header: 'Token Name',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'qty',
    header: 'Quota',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? (
          <Box>
            <span>{CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())}</span>{' '}
          </Box>
        ) : (
          <span>-</span>
        )}
      </Box>
    )
  }
]

export default columns
