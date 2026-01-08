import { CoreUtilsNumbro } from '@backoffice/utils'
import { MRT_ColumnDef } from 'material-react-table'
import { IListMenuPrice } from '../types'
// import { Box, MenuItem, Select } from '@mui/material'
// import { CoreUtilsNumbro } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnMultiplePrice = (pageIndex: number, pageSize: number): MRT_ColumnDef<IListMenuPrice>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    accessorKey: 'menuTemplateName',
    header: 'Menu Template',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'menuName',
    header: 'Menu Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'menuPrice',
    header: 'Price',
    Cell: ({ row }) => {
      const dataRow = row.original
      return (
        <div style={{ textAlign: 'right' }}>
          <span>
            Rp{' '}
            {dataRow?.isInclusive
              ? CoreUtilsNumbro.default.formatCurrency(dataRow?.menuPriceAfterTax)
              : CoreUtilsNumbro.default.formatCurrency(dataRow?.menuPriceBeforeTax)}
          </span>
        </div>
      )
    },
    enableColumnFilter: false
  }
]

export default columnMultiplePrice
