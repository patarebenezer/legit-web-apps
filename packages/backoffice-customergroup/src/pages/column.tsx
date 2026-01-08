import { MRT_ColumnDef } from 'material-react-table'
import { IListCustomerGroup } from '../types'
import { Box, MenuItem, Select } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  onClickCustomerListDetail: (_row: IListCustomerGroup) => void
): MRT_ColumnDef<IListCustomerGroup>[] => [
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
          onClickCustomerListDetail(row.original)
        }}
      >
        View Details
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableColumnFilter: false,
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
        <MenuItem value='inActive'>InActive</MenuItem>
        <MenuItem value='draft'>Draft</MenuItem>
      </Select>
    ),
    enableSorting: false
  },
  {
    accessorKey: 'id',
    header: 'Group ID',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'groupName',
    header: 'Group Name',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'groupDescription',
    header: 'Group Description',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
