import { MRT_ColumnDef } from 'material-react-table'
import { IListPartnership } from '../types'
import { Box } from '@mui/material'
import moment from 'moment'
import { CoreUtilsNumbro } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (onClickCoinDetail: (_row: IListPartnership) => void): MRT_ColumnDef<IListPartnership>[] => [
  {
    header: 'Action',
    enableColumnFilter: false,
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
          onClickCoinDetail(row.original)
        }}
      >
        View Details
      </Box>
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
            cell.getValue<string>() === 'active'
              ? '#eefbe5'
              : cell.getValue<string>() === 'inActive'
              ? '#ffeae9'
              : '#f3eada',
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'active'
              ? '#72e128'
              : cell.getValue<string>() === 'inActive'
              ? '#ff4d49'
              : '#fdb528',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'active' ? (
          <span>Active</span>
        ) : cell.getValue<string>() === 'inActive' ? (
          <span>InActive</span>
        ) : cell.getValue<string>() === 'draft' ? (
          <span>Draft</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'active' },
      { text: 'InActive', value: 'inActive' },
      { text: 'Draft', value: 'draft' }
    ]
  },
  {
    accessorKey: 'partnerName',
    header: 'Nama Partnership',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'createdAt',
    header: 'Partnership Date',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD MMM YYYY') : <span>-</span>
  },
  {
    accessorKey: 'numOfMember',
    header: 'Total Member',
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
