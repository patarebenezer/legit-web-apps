import { MRT_ColumnDef } from 'material-react-table'
import { Typography } from '@mui/material'
import { CoreUtilsNumbro } from '@odoo/utils'

const columns = (): MRT_ColumnDef<any>[] => [
  {
    accessorFn: (row: any) => {
      let data: string[] = []
      if (row.account_type && !row.headerId) {
        row.account_type.split('_').map((value: any, index: number) => {
          data.push(value)
        })
      }
      return data.join(' ').toUpperCase()
    },
    id: 'id',
    header: 'Account Type',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() && !row.original.headerId ? (
        <Typography
          fontSize={12}
          fontWeight={700}
          variant='body1'
          // ml={['Total Expense Direct Cost', 'Gross Profit'].includes(row.original.account_type) ? 5 : 0}
        >
          {cell.getValue<string>()}
        </Typography>
      ) : cell.getValue<string>() ? (
        cell.getValue<string>()
      ) : (
        ''
      ),
    enableHiding: false,
    size: 100
  },
  {
    accessorFn: (row: any) => {
      let data: string[] = []
      if (row.account_name && ['Total Expense Direct Cost', 'Gross Profit'].includes(row.account_name)) {
        row.account_name.split(' ').map((value: any, index: number) => {
          data.push(value)
        })
      } else if (row.account_name) {
        row.account_name.split(' ').map((value: any, index: number) => {
          if (index === 0) {
            data.push(value)
          }
        })
      }
      return data.join(' ')
    },
    header: 'Account',
    size: 150,
    Cell: ({ cell, row }) =>
      cell.getValue<string>() && ['Total Expense Direct Cost', 'Gross Profit'].includes(row.original.account_name) ? (
        <Typography fontSize={12} fontWeight={700} variant='body1' textAlign={'left'}>
          {cell.getValue<string>()}
        </Typography>
      ) : cell.getValue<string>() ? (
        <Typography fontSize={12} variant='body1' textAlign={'center'}>
          {cell.getValue<string>()}
        </Typography>
      ) : (
        ''
      )
  },
  {
    accessorFn: (row: any) => {
      let data: string[] = []
      if (row.account_name && !['Total Expense Direct Cost', 'Gross Profit'].includes(row.account_name)) {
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
    accessorKey: 'prevPeriod',
    header: 'Prev Period',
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
    accessorKey: 'period',
    header: 'Period',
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
    accessorKey: 'sales',
    header: '% Sales',
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    size: 125,
    Cell: ({ cell }) =>
      cell.getValue<number>() ? CoreUtilsNumbro.default.formatDecimal(cell.getValue<number>().toString()) : ''
  },
  {
    accessorKey: 'prevYTD',
    header: 'Prev YTD',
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
    accessorKey: 'YTD',
    header: 'YTD',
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
    accessorKey: 'salesYTD',
    header: '% Sales',
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    size: 125,
    Cell: ({ cell }) =>
      cell.getValue<number>() ? CoreUtilsNumbro.default.formatDecimal(cell.getValue<number>().toString()) : ''
  }
]

export default columns
