import { MRT_ColumnDef } from 'material-react-table'
import { IListMenuRecomendation } from '../../types'
import { CoreUtilsNumbro } from '@backoffice/utils'

const columns = (): MRT_ColumnDef<IListMenuRecomendation>[] => [
  {
    accessorKey: 'mealCategory',
    header: 'Meal Category',
    filterVariant: 'select',
    filterFn: 'equals',
    filterSelectOptions: [
      { text: 'Morning', value: 'Morning' },
      { text: 'Lunch', value: 'Lunch' },
      { text: 'Tea Time', value: 'Tea Time' },
      { text: 'Dinner', value: 'Dinner' },
      { text: 'After Hours', value: 'After Hours' }
    ],
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'mealTime',
    header: 'Meal Time',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'brandName',
    header: 'Brand Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'productId',
    header: 'Product id',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'productName',
    header: 'Product name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'price',
    header: 'Price',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>-</span>,
    enableSorting: false
  },
  {
    accessorKey: 'customerGroup',
    header: 'Customer Group',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  }
]

export default columns
