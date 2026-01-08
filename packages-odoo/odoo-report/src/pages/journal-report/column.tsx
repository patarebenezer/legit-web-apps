import { MRT_ColumnDef } from 'material-react-table'
import { CoreUtilsNumbro } from '@odoo/utils'
import { Typography } from '@mui/material'
const columns = (): MRT_ColumnDef<any>[] => [
  {
    accessorFn: row => {
      let data: string[] = []
      if (row.account_name === row.id) {
        row.account_name.split(' ').map((value: any, index: number) => {
          if (index === 0) {
            data.push(value)
          }
        })
      }
      return !row.headerId ? row.journal_name.toUpperCase() : row.id === row.move_name ? row.move_name : data.join(' ')
    },
    id: 'account',
    header: 'account',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() && row.original.id === row.original.account_name ? (
        <Typography fontSize={12} variant='body1' ml={5}>
          {cell.getValue<string>()}
        </Typography>
      ) : cell.getValue<string>() ? (
        <Typography fontSize={12} fontWeight={700} variant='body1' ml={!row.original.headerId ? 0 : 3}>
          {cell.getValue<string>()}
        </Typography>
      ) : (
        ''
      ),
    enableHiding: false,
    size: 150
  },
  {
    accessorFn: (row: any) => {
      let data: string[] = []
      if (row.account_name) {
        row.account_name.split(' ').map((value: any, index: number) => {
          if (index >= 1) {
            data.push(value)
          }
        })
      }
      return data.join(' ')
    },
    header: 'Description',
    size: 150,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '')
  },
  {
    accessorKey: 'region_name',
    header: 'Region',
    size: 125,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '')
  },
  {
    accessorKey: 'brand_name',
    header: 'Brand',
    size: 125,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '')
  },
  {
    accessorKey: 'outlet_name',
    header: 'Outlet',
    size: 125,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '')
  },
  {
    accessorKey: 'debit',
    header: 'Debit',
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    size: 125,
    Cell: ({ cell }) =>
      cell.getValue<number>() ? CoreUtilsNumbro.default.formatCurrency(Number(cell.getValue<number>()).toFixed(2)) : ''
  },
  {
    accessorKey: 'credit',
    header: 'Credit',
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    size: 125,
    Cell: ({ cell }) =>
      cell.getValue<number>() ? CoreUtilsNumbro.default.formatCurrency(Number(cell.getValue<number>()).toFixed(2)) : ''
  },

  {
    accessorKey: 'balance',
    header: 'Balance',
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    size: 125,
    Cell: ({ cell }) =>
      cell.getValue<number>() ? CoreUtilsNumbro.default.formatCurrency(Number(cell.getValue<number>()).toFixed(2)) : ''
  }
]

export default columns
