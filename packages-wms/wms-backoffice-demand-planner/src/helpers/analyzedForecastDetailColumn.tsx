/* MUI Imports */

/* Third Party Imports */
import { Typography } from '@mui/material'
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import { AnalyzeForecastInputColumn } from 'src/components'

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
  outlets?: Array<{ outletCode: string; outletName: string }>
  onStartUpdateQuantity: () => void
  onFinishUpdateQuantity: () => void
}

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const columns = (params: IParams): MRT_ColumnDef<any>[] => {
  const { id, outlets, pageSize, pageIndex, viewOnly = true, onStartUpdateQuantity, onFinishUpdateQuantity } = params

  let result: MRT_ColumnDef<any>[] = [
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
      header: 'UOM',
      accessorKey: 'unitOfMeasure',
      accessorFn: originalRow => originalRow.unitOfMeasure || '-'
    }
  ]

  if (outlets) {
    result = result.concat(
      outlets.map(outlet => ({
        header: '',
        Header: () => (
          <Typography variant='inherit'>
            {outlet.outletCode}
            <br />
            <b>{outlet.outletName}</b>
          </Typography>
        ),
        accessorKey: 'outlet',
        accessorFn: originalRow => {
          return originalRow[outlet.outletCode] == null ? '-' : format(originalRow[outlet.outletCode].toString())
        },
        Cell: viewOnly
          ? undefined
          : ({ row }) => {
              const itemCode = row.original.itemCode
              const outletCode = outlet.outletCode
              const unitOfMeasure = row.original.unitOfMeasure
              if (row.original[outlet.outletCode] == null) return '-'
              return (
                <AnalyzeForecastInputColumn
                  id={id}
                  itemCode={itemCode}
                  outletCode={outletCode}
                  unitOfMeasure={unitOfMeasure}
                  defaultValue={row.original[outlet.outletCode]}
                  onStartUpdateQuantity={onStartUpdateQuantity}
                  onFinishUpdateQuantity={onFinishUpdateQuantity}
                />
              )
            }
      }))
    )
  }

  return result
}

export default columns
