/* Third Party Imports */
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListInventoryMovement } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number): string =>
  numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const columns = (pageSize: number, pageIndex: number): MRT_ColumnDef<IListInventoryMovement>[] => [
  {
    header: 'No',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Warehouse Code',
    accessorKey: 'warehouseCode',
    accessorFn: originalRow => originalRow.warehouseCode || '-'
  },
  {
    header: 'Warehouse Name',
    accessorKey: 'warehouseName',
    accessorFn: originalRow => originalRow.warehouseName || '-'
  },
  {
    header: 'Brand Name',
    accessorKey: 'brand',
    accessorFn: originalRow => originalRow.brand || '-'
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
    accessorKey: 'uom',
    accessorFn: originalRow => originalRow.uom || '-'
  },
  {
    header: 'Begining',
    id: 'begining',
    muiTableHeadCellProps: { sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) },
    columns: [
      {
        header: 'Qty',
        accessorKey: 'qtyBeginning',
        accessorFn: originalRow => (originalRow.qtyBeginning == null ? '-' : format(originalRow.qtyBeginning)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      },
      {
        header: 'Value',
        accessorKey: 'valueBeginning',
        accessorFn: originalRow => (originalRow.valueBeginning == null ? '-' : format(originalRow.valueBeginning)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      }
    ]
  },
  {
    header: 'GR',
    id: 'gr',
    muiTableHeadCellProps: { sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) },
    columns: [
      {
        header: 'Qty',
        accessorKey: 'qtyGoodsReceive',
        accessorFn: originalRow => (originalRow.qtyGoodsReceive == null ? '-' : format(originalRow.qtyGoodsReceive)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      },
      {
        header: 'Value',
        accessorKey: 'valueGoodsReceive',
        accessorFn: originalRow =>
          originalRow.valueGoodsReceive == null ? '-' : format(originalRow.valueGoodsReceive),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      }
    ]
  },
  {
    header: 'Prod In',
    id: 'prodIn',
    muiTableHeadCellProps: { sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) },
    columns: [
      {
        header: 'Qty',
        accessorKey: 'qtyProdIn',
        accessorFn: originalRow => (originalRow.qtyProdIn == null ? '-' : format(originalRow.qtyProdIn)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      },
      {
        header: 'Value',
        accessorKey: 'valueProdIn',
        accessorFn: originalRow => (originalRow.valueProdIn == null ? '-' : format(originalRow.valueProdIn)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      }
    ]
  },
  {
    header: 'Prod Out',
    id: 'prodOut',
    muiTableHeadCellProps: { sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) },
    columns: [
      {
        header: 'Qty',
        accessorKey: 'qtyProdOut',
        accessorFn: originalRow => (originalRow.qtyProdOut == null ? '-' : format(originalRow.qtyProdOut)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      },
      {
        header: 'Value',
        accessorKey: 'valueProdOut',
        accessorFn: originalRow => (originalRow.valueProdOut == null ? '-' : format(originalRow.valueProdOut)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      }
    ]
  },
  {
    header: 'Transfer In',
    id: 'transferIn',
    muiTableHeadCellProps: { sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) },
    columns: [
      {
        header: 'Qty',
        accessorKey: 'qtyTransferIn',
        accessorFn: originalRow => (originalRow.qtyTransferIn == null ? '-' : format(originalRow.qtyTransferIn)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      },
      {
        header: 'Value',
        accessorKey: 'valueTransferIn',
        accessorFn: originalRow => (originalRow.valueTransferIn == null ? '-' : format(originalRow.valueTransferIn)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      }
    ]
  },
  {
    header: 'Transfer Out',
    id: 'transferOut',
    muiTableHeadCellProps: { sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) },
    columns: [
      {
        header: 'Qty',
        accessorKey: 'qtyTransferOut',
        accessorFn: originalRow => (originalRow.qtyTransferOut == null ? '-' : format(originalRow.qtyTransferOut)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      },
      {
        header: 'Value',
        accessorKey: 'valueTransferOut',
        accessorFn: originalRow => (originalRow.valueTransferOut == null ? '-' : format(originalRow.valueTransferOut)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      }
    ]
  },
  {
    header: 'Sales Out',
    id: 'salesOut',
    muiTableHeadCellProps: { sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) },
    columns: [
      {
        header: 'Qty',
        accessorKey: 'qtySalesOut',
        accessorFn: originalRow => (originalRow.qtySalesOut == null ? '-' : format(originalRow.qtySalesOut)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      },
      {
        header: 'Value',
        accessorKey: 'valueSalesOut',
        accessorFn: originalRow => (originalRow.valueSalesOut == null ? '-' : format(originalRow.valueSalesOut)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      }
    ]
  },
  {
    header: 'Misc In',
    id: 'miscIn',
    muiTableHeadCellProps: { sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) },
    columns: [
      {
        header: 'Qty',
        accessorKey: 'qtyMiscIn',
        accessorFn: originalRow => (originalRow.qtyMiscIn == null ? '-' : format(originalRow.qtyMiscIn)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      },
      {
        header: 'Value',
        accessorKey: 'valueMiscIn',
        accessorFn: originalRow => (originalRow.valueMiscIn == null ? '-' : format(originalRow.valueMiscIn)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      }
    ]
  },
  {
    header: 'Misc Out',
    id: 'miscOut',
    muiTableHeadCellProps: { sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) },
    columns: [
      {
        header: 'Qty',
        accessorKey: 'qtyMiscOut',
        accessorFn: originalRow => (originalRow.qtyMiscOut == null ? '-' : format(originalRow.qtyMiscOut)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      },
      {
        header: 'Value',
        accessorKey: 'valueMiscOut',
        accessorFn: originalRow => (originalRow.valueMiscOut == null ? '-' : format(originalRow.valueMiscOut)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      }
    ]
  },
  {
    header: 'Cycle Count',
    id: 'cycleCount',
    muiTableHeadCellProps: { sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) },
    columns: [
      {
        header: 'Qty',
        accessorKey: 'qtyCycleCount',
        accessorFn: originalRow => (originalRow.qtyCycleCount == null ? '-' : format(originalRow.qtyCycleCount)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      },
      {
        header: 'Value',
        accessorKey: 'valueCycleCount',
        accessorFn: originalRow => (originalRow.valueCycleCount == null ? '-' : format(originalRow.valueCycleCount)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      }
    ]
  },
  {
    header: 'Variance',
    id: 'variance',
    muiTableHeadCellProps: { sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) },
    columns: [
      {
        header: 'Qty',
        accessorKey: 'qtyVariance',
        accessorFn: originalRow => (originalRow.qtyVariance == null ? '-' : format(originalRow.qtyVariance)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      },
      {
        header: 'Value',
        accessorKey: 'valueVariance',
        accessorFn: originalRow => (originalRow.valueVariance == null ? '-' : format(originalRow.valueVariance)),
        muiTableBodyCellProps: { align: 'center' },
        muiTableHeadCellProps: { align: 'center', sx: theme => ({ borderLeft: `1px solid ${theme.palette.divider}` }) }
      }
    ]
  }
]

export default columns
