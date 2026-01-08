/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListDataTable } from 'src/types'
import { numericFormatter } from 'react-number-format'
import dayjs from 'dayjs'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (pageSize: number, pageIndex: number): MRT_ColumnDef<IListDataTable>[] => [
  {
    header: 'No',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Warehouse',
    accessorKey: 'masterWarehouseName',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Item Code',
    accessorKey: 'productCode'
  },
  {
    header: 'Item Name',
    accessorKey: 'productName'
  },
  {
    header: 'Stock Location',
    accessorKey: 'stockLocation'
  },
  {
    header: 'Expired Date',
    accessorKey: 'expiredDate',
    accessorFn: originalRow => (originalRow.expiredDate ? dayjs(originalRow.expiredDate).format('DD MMM YYYY') : '-')
  },
  {
    header: 'Basket Number',
    accessorKey: 'basketCode',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'QTY',
    accessorKey: 'qty',
    accessorFn: originalRow => numericFormatter(originalRow.qty.toString(), { decimalScale: 3, thousandSeparator: ',' })
  },
  {
    header: 'UOM',
    accessorKey: 'unitOfMeasure'
  }
]

export default columns
