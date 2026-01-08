/* MUI Imports */
import { ReactNode } from 'react'
/* Third Party Imports */
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import { IProductListGRFC } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const columns = (
  pageSize: number,
  pageIndex: number,
  inputAdjustForeCast: (_idx: number) => ReactNode
): MRT_ColumnDef<IProductListGRFC>[] => [
  {
    muiTableHeadCellProps: {
      align: 'center'
    },
    muiTableBodyCellProps: {
      align: 'center'
    },
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 60
  },
  {
    header: 'Item Code',
    accessorKey: 'itemCode',
    accessorFn: originalRow => originalRow.itemCode || '-'
  },
  {
    header: 'Item Name',
    accessorKey: 'itemName',
    accessorFn: originalRow => originalRow.itemName || '-'
  },
  {
    header: 'Brand Name',
    accessorKey: 'brandName',
    accessorFn: originalRow => originalRow.brandName || '-'
  },
  {
    header: 'Total Forecast',
    accessorKey: 'totalForecast',
    accessorFn: originalRow => (originalRow.totalForecast == null ? '-' : format(originalRow?.totalForecast))
  },
  {
    header: 'Adjust Forecast',
    Cell: ({ row }) => inputAdjustForeCast(row.index)
  },
  {
    header: 'Percentage',
    accessorKey: 'percentage',
    accessorFn: originalRow => (!originalRow.percentage ? '-' : `${format(originalRow?.percentage)}%`)
  }
]

export default columns
