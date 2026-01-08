/* Third Party Imports */
import dayjs from 'dayjs'
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListDataTable } from 'src/types'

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
    header: 'Created Date',
    accessorKey: 'createdDate',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow => (originalRow.createdDate ? dayjs(originalRow.createdDate).format('DD MMM YYYY') : '-')
  },
  {
    header: 'ETA Date',
    accessorKey: 'etaDate',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow => (originalRow.etaDate ? dayjs(originalRow.etaDate).format('DD MMM YYYY') : '-')
  },
  {
    header: 'Warehouse',
    accessorKey: 'warehouse',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Customer',
    accessorKey: 'customer',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'SO No',
    accessorKey: 'soNumber',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Shipping Date',
    accessorKey: 'shippingDate',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow => (originalRow.shippingDate ? dayjs(originalRow.shippingDate).format('DD MMM YYYY') : '-')
  },
  {
    header: 'Item Code',
    accessorKey: 'itemCode'
  },
  {
    header: 'Item Name',
    accessorKey: 'itemName'
  },
  {
    header: 'QTY Req',
    accessorKey: 'qtyReq',
    accessorFn: originalRow =>
      numericFormatter(originalRow.qtyReq.toString(), { decimalScale: 3, thousandSeparator: ',' })
  },
  {
    header: 'QTY Ship',
    accessorKey: 'qtyShip',
    accessorFn: originalRow =>
      originalRow?.qtyShip
        ? numericFormatter(originalRow?.qtyShip.toString(), { decimalScale: 3, thousandSeparator: ',' })
        : '-'
  },
  {
    header: 'QTY Actual Ship',
    accessorKey: 'qtyActualShip',
    accessorFn: originalRow =>
      originalRow?.qtyActualShip
        ? numericFormatter(originalRow?.qtyActualShip.toString(), { decimalScale: 3, thousandSeparator: ',' })
        : '-'
  },
  {
    header: 'QTY Return',
    accessorKey: 'qtyReturn',
    accessorFn: originalRow =>
      originalRow?.qtyReturn
        ? numericFormatter(originalRow?.qtyReturn.toString(), { decimalScale: 3, thousandSeparator: ',' })
        : '-'
  },
  {
    header: 'UOM',
    accessorKey: 'uom'
  },
  {
    header: 'SO Status',
    accessorKey: 'soStatus',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
