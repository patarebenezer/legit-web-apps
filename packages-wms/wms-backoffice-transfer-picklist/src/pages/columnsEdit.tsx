/* Third Party Imports */
import { Button, Checkbox } from '@mui/material'
import { numericFormatter } from 'react-number-format'
import dayjs from 'dayjs'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IProductList } from '../types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

type IParams = {
  /** @default true */
  isAddItemButtonDisabled?: boolean
  onAddItemButtonClick: (product: IProductList) => void
  /** @default true */
  isCheckboxDisabled?: boolean
  onCheckboxChange: (params: { data: IProductList; checked: boolean }) => void
}

const format = (value: number) =>
  numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',', decimalSeparator: '.' })

const columnsEdit = (params: IParams): MRT_ColumnDef<IProductList & { id: string; isSelected?: boolean }>[] => {
  const { isAddItemButtonDisabled = true, onAddItemButtonClick, isCheckboxDisabled = true, onCheckboxChange } = params

  return [
    {
      header: 'No',
      size: 10,
      Cell: ({ row }) => row.index + 1
    },
    {
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      header: 'Action',
      size: 50,
      Cell: ({ row }) => {
        return (
          <Checkbox
            disabled={isCheckboxDisabled}
            checked={!!row.original.isSelected}
            onChange={e => onCheckboxChange({ data: row.original, checked: e.target.checked })}
          />
        )
      }
    },
    {
      header: 'Add Item',
      size: 160,
      Cell: ({ row }) => {
        return (
          <Button
            variant='outlined'
            color='primary'
            disabled={isAddItemButtonDisabled || row.original.qtyAvailable === 0}
            onClick={() => onAddItemButtonClick(row.original)}
            sx={theme => ({
              color:
                isAddItemButtonDisabled || row.original.qtyAvailable === 0
                  ? undefined
                  : `${theme.palette.primary.main} !important`
            })}
          >
            Add
          </Button>
        )
      }
    },
    {
      header: 'Item Code',
      accessorKey: 'productCode',
      accessorFn: originalRow => originalRow.productCode || '-'
    },
    {
      header: 'Item Name',
      accessorKey: 'productName',
      accessorFn: originalRow => originalRow.productName || '-'
    },
    {
      header: 'Basket Number',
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
      accessorKey: 'expiredDate',
      Cell: ({ cell, row }) => (row.original.expiredDate ? dayjs(cell.getValue<string>()).format('DD MMM YYYY') : '-')
    },
    {
      header: 'Qty Summary',
      accessorKey: 'qtyRequest',
      accessorFn: originalRow => (originalRow.qtyRequest == null ? '-' : format(originalRow.qtyRequest))
    },
    {
      header: 'Picked Qty',
      accessorKey: 'qtyPicked',
      accessorFn: originalRow => (originalRow.qtyPicked == null ? '-' : format(originalRow.qtyPicked))
    },
    {
      header: 'Qty Available',
      accessorKey: 'qtyAvailable',
      accessorFn: originalRow => (originalRow.qtyAvailable == null ? '-' : format(originalRow.qtyAvailable)),
      Cell: ({ cell, row }) => {
        const isQtyPickedPresent = row.original.qtyPicked
        const isQtyPickPresent = row.original.qtyPick
        const isQtyAvailablePresent = row.original.qtyAvailable

        const isProductCanBePicked = isQtyPickedPresent || isQtyPickPresent || isQtyAvailablePresent

        if (!isProductCanBePicked) return 'Qty Is Not Available'
        return cell.getValue<string>()
      }
    },
    {
      header: 'Pick Qty',
      accessorKey: 'qtyPick',
      accessorFn: originalRow => (originalRow.qtyPick == null ? '-' : format(originalRow.qtyPick))
    },
    {
      header: 'UOM',
      accessorKey: 'unitOfMeasure',
      accessorFn: originalRow => originalRow.unitOfMeasure || '-'
    }
  ]
}

export default columnsEdit
