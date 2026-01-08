import { MRT_ColumnDef } from 'material-react-table'
import { TBucketList } from '../types'
import { numericFormatter } from 'react-number-format'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const columnStorage = (): MRT_ColumnDef<TBucketList>[] => [
  {
    accessorKey: 'productInventoryBucketCode',
    header: 'Basket Number'
  },
  {
    accessorKey: 'qty',
    header: 'Basket Qty',
    accessorFn: originalRow => ` ${format(originalRow?.qty)}`
  }
]

export default columnStorage
