import { MRT_ColumnDef } from 'material-react-table'
import { IListVariant } from '../types'
import { Box } from '@mui/material'
// import { RemoveRedEyeOutlined, DeleteOutlineOutlined } from '@mui/icons-material'
import { CoreUtilsNumbro } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (setOpenModalEditDetails: (_row: IListVariant) => void): MRT_ColumnDef<IListVariant>[] => [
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
          setOpenModalEditDetails(row.original)
        }}
      >
        View Details
      </Box>
    )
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
    accessorKey: 'variantCatId',
    header: 'Variant Cat ID',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'variantCatName',
    header: 'Variant Cat Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'variantId',
    header: 'Variant ID',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'variantName',
    header: 'Variant Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'variantPrice',
    header: 'Variant Price',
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
  }
]

export default columns
