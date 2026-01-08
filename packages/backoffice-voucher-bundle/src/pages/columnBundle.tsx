import { Box } from '@mui/material'
import { MRT_ColumnDef, MRT_Row } from 'material-react-table'
import { IPropsBundle } from '../types'
import { startCase, lowerCase } from 'lodash'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const toTitleCase = (str: any) => {
  return startCase(lowerCase(str))
}

const columns = (
  onOpenModalEditDetails: (_row: MRT_Row<IPropsBundle>) => void,
  onOpenModalDelete: (_row: MRT_Row<IPropsBundle>) => void,
  visible: any
): MRT_ColumnDef<IPropsBundle>[] => [
  {
    accessorKey: 'position',
    header: 'Sequence',
    enableColumnFilter: false,
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    accessorKey: 'voucherCode',
    header: 'Voucher Id',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'transactionType',
    header: 'Transaction Type',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? toTitleCase(cell.getValue<string>().replace('_', ' ')) : <span>-</span>
  },
  {
    accessorKey: 'voucherType',
    header: 'Voucher Type',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'voucherName',
    header: 'Voucher Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'waitingPeriodValue',
    header: 'Waiting Period',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? <span>{cell.getValue<string>()} Hours</span> : <span>-</span>)
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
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
            onOpenModalEditDetails(row)
          }}
        >
          Edit
        </Box>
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
            cursor: 'pointer',
            display: visible ? 'block' : 'none'
          })}
          onClick={() => {
            onOpenModalDelete(row)
          }}
        >
          Delete
        </Box>
      </Box>
    ),
    enableColumnFilter: false
  }
]

export default columns
