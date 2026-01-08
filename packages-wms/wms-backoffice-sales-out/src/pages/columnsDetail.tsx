import type { MRT_ColumnDef } from 'material-react-table'
import type { IProductListDetail } from 'src/types'
import dayjs from 'dayjs'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsDetail = (): MRT_ColumnDef<IProductListDetail>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    accessorKey: 'productCode',
    header: 'Item Code'
  },
  {
    accessorKey: 'productName',
    header: 'Item Name'
  },
  {
    accessorKey: 'expiredDate',
    header: 'Expired Date',
    Cell: ({ cell, row }) => (row.original.expiredDate ? dayjs(cell.getValue<string>()).format('DD MMM YYYY') : '-')
  },
  {
    accessorKey: 'qty',
    header: 'PICK&PACK'
  },
  {
    accessorKey: 'uOM',
    header: 'UOM'
  }
]

export default columnsDetail
