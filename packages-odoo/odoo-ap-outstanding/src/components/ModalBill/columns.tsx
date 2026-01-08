import { MRT_ColumnDef } from 'material-react-table'
import { CoreUtilsNumbro } from '@odoo/utils'

const columns = (): MRT_ColumnDef<any>[] => [
  {
    accessorKey: 'po_num',
    header: 'PO Number',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'subtotal_price',
    header: 'Total',
    Cell: ({ cell }) =>
      cell.getValue<number>() ? (
        CoreUtilsNumbro.default.formatCurrency(Number(cell.getValue<number>()).toFixed(2))
      ) : (
        <span>0</span>
      ),
    muiTableHeadCellProps: {
      align: 'center'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    size: 100
  }
]

export default columns
