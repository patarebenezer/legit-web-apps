import { MRT_ColumnDef } from 'material-react-table'
import { CoreUtilsNumbro } from '@odoo/utils'
import { Typography } from '@mui/material'
const columns = (): MRT_ColumnDef<any>[] => [
  {
    accessorFn: (row: any) => {
      let data: string[] = []
      if (row.id === row.account_type) {
        row.account_type.split('_').map((value: any) => {
          data.push(value[0].toUpperCase() + value.slice(1))
        })
      }
      return row.id === row.account_internal_group ? row.account_internal_group.toUpperCase() : data.join(' ')
    },
    header: 'Account Type',
    id: 'id',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <Typography
          fontSize={12}
          fontWeight={700}
          variant='body1'
          ml={row.original.id === row.original.account_internal_group ? 0 : 3}
        >
          {cell.getValue<string>()}
        </Typography>
      ) : (
        ''
      ),
    enableHiding: false,
    size: 100
  },
  {
    accessorFn: (row: any) => {
      let data: string[] = []
      if (row.account_name) {
        row.account_name.split(' ').map((value: any, index: number) => {
          if (index === 0) {
            data.push(value)
          }
        })
      }
      return data.join(' ')
    },
    id: 'account',
    header: 'Account',
    size: 150,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '')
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
    accessorKey: 'debit',
    header: 'Debit',
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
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
    Cell: ({ cell }) =>
      cell.getValue<number>() ? CoreUtilsNumbro.default.formatCurrency(Number(cell.getValue<number>()).toFixed(2)) : ''
  }
]

export default columns
