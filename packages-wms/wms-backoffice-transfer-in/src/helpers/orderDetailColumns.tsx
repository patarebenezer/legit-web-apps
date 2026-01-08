/* MUI Imports */
import { Box, IconButton, Tooltip } from '@mui/material'

/* Icon Imports */
import { ContentPasteGoOutlined, ErrorOutlineOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IProductList } from 'src/types'

type TParams = {
  /** @default false */
  canManage?: boolean
  onProcessButtonClick: (product: IProductList) => void
  onNotReceivedButtonClick: (product: IProductList) => void
}

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number) =>
  numericFormatter(value.toString(), { decimalScale: 2, thousandSeparator: ',', decimalSeparator: '.' })

const orderDetailColumns = (params: TParams): MRT_ColumnDef<IProductList>[] => {
  const { canManage = false, onProcessButtonClick, onNotReceivedButtonClick } = params

  return [
    {
      header: 'No',
      size: 10,
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      Cell: ({ row }) => row.index + 1
    },
    {
      header: 'Action',
      maxSize: 150,
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      Cell: ({ row }) => (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {canManage ? (
            row.original.transferInInventoryId && !row.original.reaccept ? (
              <Tooltip title='Details'>
                <IconButton onClick={() => onProcessButtonClick(row.original)}>
                  <RemoveRedEyeOutlined />
                </IconButton>
              </Tooltip>
            ) : (
              <>
                <Tooltip title='Process'>
                  <IconButton onClick={() => onProcessButtonClick(row.original)}>
                    <ContentPasteGoOutlined />
                  </IconButton>
                </Tooltip>
                {row.original.reaccept ? null : (
                  <Tooltip title='Not Received'>
                    <IconButton onClick={() => onNotReceivedButtonClick(row.original)}>
                      <ErrorOutlineOutlined />
                    </IconButton>
                  </Tooltip>
                )}
              </>
            )
          ) : (
            <Tooltip title='Details'>
              <IconButton onClick={() => onProcessButtonClick(row.original)}>
                <RemoveRedEyeOutlined />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      )
    },
    {
      header: 'Item Code',
      maxSize: 150,
      accessorKey: 'productCode',
      accessorFn: originalRow => originalRow.productCode || '-'
    },
    {
      header: 'Item Name',
      accessorKey: 'productName',
      accessorFn: originalRow => originalRow.productName || '-'
    },
    {
      header: 'Expired Date',
      maxSize: 150,
      accessorKey: 'expiredDate',
      accessorFn: originalRow =>
        originalRow.expiredDate && originalRow.expiredDate !== '-'
          ? dayjs(originalRow.expiredDate).format('DD MMM YYYY')
          : '-'
    },
    {
      header: 'Receive UOM',
      accessorKey: 'unitOfMeasure',
      accessorFn: originalRow => originalRow.unitOfMeasure || '-'
    },
    {
      header: 'Shipped QTY',
      maxSize: 100,
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      accessorKey: 'qtyShipped',
      accessorFn: originalRow => (originalRow.qtyShipped == null ? '-' : format(originalRow.qtyShipped))
    },
    {
      header: 'Receiving QTY',
      maxSize: 100,
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      accessorKey: 'qtyReceived',
      accessorFn: originalRow => (originalRow.qtyReceived == null ? '-' : format(originalRow.qtyReceived))
    },
    {
      header: 'Unreceiving QTY',
      maxSize: 100,
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      accessorKey: 'qtyNotReceived',
      accessorFn: originalRow => (originalRow.qtyNotReceived == null ? '-' : format(originalRow.qtyNotReceived))
    },
    {
      header: 'Return QTY',
      maxSize: 100,
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      accessorKey: 'qtyReturn',
      accessorFn: originalRow => (originalRow.qtyReturn == null ? '-' : format(originalRow.qtyReturn))
    },
    {
      header: 'Outstanding QTY',
      maxSize: 100,
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      accessorKey: 'qtyOutstanding',
      accessorFn: originalRow => (originalRow.qtyOutstanding == null ? '-' : format(originalRow.qtyOutstanding))
    }
  ]
}

export default orderDetailColumns
