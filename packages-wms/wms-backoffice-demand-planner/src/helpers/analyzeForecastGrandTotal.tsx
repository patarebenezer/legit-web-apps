/* Third Party Imports */
import { numericFormatter } from 'react-number-format'
import { AnalyzeForecastGrandTotalInputColumn } from 'src/components'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListGrandTotal } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

type IParams = {
  id: string
  pageSize: number
  pageIndex: number
  viewOnly?: boolean
  onStartUpdateQuantity: () => void
  onFinishUpdateQuantity: () => void
}

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const columns = (params: IParams): MRT_ColumnDef<IListGrandTotal>[] => {
  const { id, pageIndex, pageSize, viewOnly = true, onStartUpdateQuantity, onFinishUpdateQuantity } = params

  return [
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
      accessorKey: 'code',
      accessorFn: originalRow => originalRow.code || '-'
    },
    {
      header: 'Item Name',
      accessorKey: 'name',
      accessorFn: originalRow => originalRow.name || '-'
    },
    {
      header: 'UOM',
      accessorKey: 'unitOfMeasure',
      accessorFn: originalRow => originalRow.unitOfMeasure || '-'
    },
    {
      header: 'Grand Total',
      accessorKey: 'qty',
      accessorFn: originalRow => (originalRow.qty == null ? '-' : format(originalRow.qty))
    },
    {
      header: 'Grand Total Adjustment',
      accessorKey: 'qty',
      accessorFn: originalRow => (originalRow.qty == null ? '-' : format(originalRow.qty)),
      Cell: viewOnly
        ? undefined
        : ({ row }) => {
            const itemCode = row.original.code
            const unitOfMeasure = row.original.unitOfMeasure
            if (row.original.qty == null) return '-'
            return (
              <AnalyzeForecastGrandTotalInputColumn
                id={id}
                itemCode={itemCode}
                unitOfMeasure={unitOfMeasure}
                defaultValue={row.original.qty}
                onStartUpdateQuantity={onStartUpdateQuantity}
                onFinishUpdateQuantity={onFinishUpdateQuantity}
              />
            )
          }
    }
  ]
}

export default columns
