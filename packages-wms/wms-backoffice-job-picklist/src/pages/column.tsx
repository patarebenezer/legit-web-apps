/* MUI Imports */
import { Button } from '@mui/material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { NumericFormatProps } from 'react-number-format'
import type { IListMasterProduct } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number, configs?: NumericFormatProps) => {
  return numericFormatter(value.toString(), {
    decimalScale: 3,
    thousandSeparator: ',',
    ...(configs ? { configs } : {})
  })
}

const columns = (
  onClickJobPickListItem: (_row: IListMasterProduct) => void,
  canManage: boolean,
  disabled?: boolean
): MRT_ColumnDef<IListMasterProduct>[] => {
  const columnData: MRT_ColumnDef<IListMasterProduct>[] = [
    {
      header: 'No',
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      Cell: ({ row }) => row.index + 1,
      size: 10
    },
    {
      header: 'Item Code',
      size: 100,
      accessorKey: 'productCode',
      accessorFn: originalRow => originalRow.productCode || '-'
    },
    {
      header: 'Item Name',
      accessorKey: 'productName',
      accessorFn: originalRow => originalRow.productName || '-'
    },
    {
      header: 'Location',
      accessorKey: 'location',
      accessorFn: originalRow => originalRow.location || '-'
    },
    {
      header: 'Storage Name',
      accessorKey: 'storage',
      accessorFn: originalRow => originalRow.storage || '-'
    },
    {
      header: 'Expired Date',
      size: 100,
      accessorKey: 'expiredDate',
      accessorFn: originalRow => (originalRow.expiredDate ? dayjs(originalRow.expiredDate).format('DD MMM YYYY') : '-')
    },
    {
      header: 'Request',
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      accessorKey: 'reqQty',
      accessorFn: originalRow => (originalRow.reqQty == null ? '-' : format(originalRow.reqQty))
    },
    {
      header: 'Picked',
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      accessorKey: 'pickedQty',
      accessorFn: originalRow => (originalRow.pickedQty == null ? '-' : format(originalRow.pickedQty))
    },
    {
      header: 'Available',
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      accessorKey: 'availableQty',
      accessorFn: originalRow =>
        !disabled && originalRow.availableQty == 0 ? 'Qty Is Not Available' : format(originalRow.availableQty)
    },
    {
      header: 'Pick',
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      accessorKey: 'pickQty',
      accessorFn: originalRow => (originalRow.pickQty == null ? '-' : format(originalRow.pickQty))
    },
    {
      header: 'UOM',
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      accessorKey: 'unitOfMeasure',
      accessorFn: originalRow => originalRow.unitOfMeasure || '-'
    }
  ]

  if (canManage) {
    columnData.splice(1, 0, {
      header: 'Add Item',
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      size: 100,
      Cell: ({ row }) => (
        <Button
          size='small'
          variant='outlined'
          disabled={disabled}
          sx={theme => ({
            color: disabled ? undefined : `${theme.palette.primary.main} !important`
          })}
          onClick={() => onClickJobPickListItem(row.original)}
        >
          Add
        </Button>
      )
    })
  }

  return columnData
}

export default columns
