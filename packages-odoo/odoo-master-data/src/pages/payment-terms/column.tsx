import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnPaymentTerms } from '../../types'
import { Typography } from '@mui/material'
import { ColumnFilterDropdown, ColumnFilterNumber, ColumnFilterString } from 'src/components'

const columns = (): MRT_ColumnDef<IListColumnPaymentTerms>[] => [
  {
    accessorKey: 'id_odoo',
    header: 'Id Odoo',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Id Odoo' />
  },
  {
    accessorKey: 'name',
    header: 'name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Name' />
  },
  {
    accessorKey: 'company_name',
    header: 'Company Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Company Name' />
  },
  {
    accessorKey: 'active',
    header: 'Active',
    Cell: ({ cell }) => (
      <Typography
        variant='body2'
        fontWeight={600}
        color={cell.getValue<boolean>() === true ? '#5cb85c' : 'red'}
        sx={{ cursor: 'default' }}
      >
        {cell.getValue<boolean>() === true ? 'Active' : 'Inactive'}
      </Typography>
    ),
    Filter: ({ column }) => (
      <ColumnFilterDropdown options={['Active', 'Inactive']} column={column} placeholder='Filter by Active' />
    )
  }
]

export default columns
