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
    accessorKey: 'createDate',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow => (originalRow.createDate ? dayjs(originalRow.createDate).format('DD MMM YYYY') : '-')
  },
  {
    header: 'Delivery Date',
    accessorKey: 'deliveryDate',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow => (originalRow.deliveryDate ? dayjs(originalRow.deliveryDate).format('DD MMM YYYY') : '-')
  },
  {
    header: 'Origin',
    accessorKey: 'origin',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Destination',
    accessorKey: 'destination',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'TR No',
    accessorKey: 'transferRequestCode',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'TO No',
    accessorKey: 'transferOutCode',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Item Code',
    accessorKey: 'code'
  },
  {
    header: 'Item Name',
    accessorKey: 'name'
  },
  {
    header: 'QTY Req',
    accessorKey: 'request',
    accessorFn: originalRow =>
      numericFormatter(originalRow.request.toString(), { decimalScale: 3, thousandSeparator: ',' })
  },
  {
    header: 'QTY Ship',
    accessorKey: 'shipped',
    accessorFn: originalRow =>
      originalRow?.shipped
        ? numericFormatter(originalRow?.shipped.toString(), { decimalScale: 3, thousandSeparator: ',' })
        : '-'
  },
  {
    header: 'QTY Receive',
    accessorKey: 'received',
    accessorFn: originalRow =>
      originalRow.received
        ? numericFormatter(originalRow.received.toString(), { decimalScale: 3, thousandSeparator: ',' })
        : '-'
  },
  {
    header: 'UOM',
    accessorKey: 'unitOfMeasureName'
  },
  {
    header: 'TR Status',
    accessorKey: 'transferRequestStatus',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'TO Status',
    accessorKey: 'transferOutStatus',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
