import { MRT_ColumnDef } from 'material-react-table'
import { IListGeneral } from 'src/types'
import { Box } from '@mui/material'
import { CoreUtilsNumbro } from '@backoffice/utils'

const actionStyle = (theme: any) => {
  return {
    backgroundColor: theme.palette.primary.main,
    borderRadius: '16px',
    color: '#fff',
    maxWidth: '12ch',
    p: '0.25rem',
    textAlign: 'center',
    alignItems: 'center',
    cursor: 'pointer'
  }
}

const formatNumber = (number: any) => {
  if (typeof number === 'number') {
    if (Number.isInteger(number)) {
      return number.toString()
    } else {
      return number.toFixed(2)
    }
  }
  return number
}

const columns = (
  onClickNPSDetail: (_row: IListGeneral) => void,
  onClickDuplicate: (_row: IListGeneral) => void
): MRT_ColumnDef<IListGeneral>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box
        sx={theme => actionStyle(theme)}
        onClick={() => {
          onClickNPSDetail(row.original)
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
    accessorKey: 'name',
    header: 'Survey Name',
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'totalEntry',
    header: 'Total Entry',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>-</span>
  },
  {
    accessorKey: 'outlets',
    header: 'Outlet',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() === '' ? 'Select All' : cell.getValue<string>())
  },
  {
    accessorKey: 'completionRate',
    header: 'Completion Rate',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <span>{formatNumber(cell.getValue<string>())} %</span> : <span>-</span>
  },
  {
    accessorKey: 'duplicate',
    header: 'Duplicate',
    Cell: ({ row }) => (
      <Box
        sx={theme => actionStyle(theme)}
        onClick={() => {
          onClickDuplicate(row.original)
        }}
      >
        Duplicate
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  }
]

export default columns
