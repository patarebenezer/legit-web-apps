import { MRT_ColumnDef } from 'material-react-table'
import { IListVariant } from '../types'
import { Box, MenuItem, Select } from '@mui/material'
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
    header: 'Status',
    enableColumnFilter: false,
    Cell: ({ cell }) => (
      <Box
        sx={theme => ({
          backgroundColor: cell.getValue<boolean>() === false ? '#ffeae9' : '#eefbe5',
          borderRadius: '16px',
          color: cell.getValue<boolean>() === false ? '#ff4d49' : '#72e128',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        })}
      >
        {cell.getValue<boolean>() === true ? 'Active' : 'InActive'}
      </Box>
    ),
    Filter: ({ column }) => (
      <Select
        labelId='demo-simple-select-label'
        id='demo-simple-select'
        value={column.getFilterValue()}
        label='Status'
        size='small'
        onChange={val => column.setFilterValue(val.target.value)}
      >
        <MenuItem value='active'>Active</MenuItem>
        <MenuItem value='inactive'>InActive</MenuItem>
      </Select>
    )
  },
  {
    accessorKey: 'variantCatId',
    header: 'Variant Cat ID',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'variantCatName',
    enableColumnFilter: false,
    header: 'Variant Cat Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'variantId',
    header: 'Variant ID',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'variantName',
    header: 'Variant Name',
    enableColumnFilter: false,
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
