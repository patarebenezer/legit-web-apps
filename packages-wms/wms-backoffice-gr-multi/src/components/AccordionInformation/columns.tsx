import { MRT_ColumnDef } from 'material-react-table'
import { IListProductSubmitted } from 'src/types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { PrintOutlined } from '@mui/icons-material'
import { numericFormatter } from 'react-number-format'

import dayjs from 'dayjs'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 2, thousandSeparator: ',' })

const columns = (
  onPrint: (_product: IListProductSubmitted) => void,
  setImageSrc: React.Dispatch<React.SetStateAction<string>>,
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>
): MRT_ColumnDef<IListProductSubmitted>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    id: 'action',
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Print'>
          <IconButton
            size='large'
            onClick={() => onPrint(row.original)}
            disabled={row.original.productType.toLocaleUpperCase() === 'NON_INVENTORY'}
          >
            <PrintOutlined />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    size: 10
  },
  {
    id: 'photo',
    header: 'Photo',
    Cell: ({ row }) => (
      <img
        src={row.original?.documents?.[0]?.documentUrl}
        alt={`photo-${row.index + 1}`}
        style={{
          cursor: row.original?.documents?.[0]?.documentUrl ? 'pointer' : 'default',
          width: 50,
          height: 50,
          objectFit: 'cover',
          objectPosition: 'center',
          borderRadius: row.original?.documents?.[0]?.documentUrl ? 10 : undefined
        }}
        onClick={
          row.original?.documents?.[0]?.documentUrl
            ? () => {
                setImageSrc(row.original?.documents?.[0]?.documentUrl)
                setOpenModal(true)
              }
            : undefined
        }
      />
    ),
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
    accessorKey: 'qtyReceived',
    header: 'Qty Receive',
    accessorFn: originalRow => (originalRow.qtyReceived === null ? '-' : format(originalRow?.qtyReceived))
  },
  {
    accessorKey: 'unitOfMeasure',
    header: 'Receive UOM'
  },
  {
    accessorKey: 'expiredDate',
    header: 'Expired Date',
    Cell: ({ cell }) => {
      const expiredDate = cell.getValue<string | null>()
      if (!expiredDate) return '-'
      return dayjs(expiredDate).format('DD MMM YYYY')
    }
  },
  {
    accessorKey: 'qtyBucket',
    header: 'Basket Qty',
    Cell: ({ cell, row }) =>
      row.original.productType.toLocaleUpperCase() === 'INVENTORY' ? cell.getValue<string>() : '-'
  },
  {
    accessorKey: 'qtyReturned',
    header: 'Return Qty',
    accessorFn: originalRow => (originalRow.qtyReturned === null ? '-' : format(originalRow?.qtyReturned))
  },
  {
    accessorKey: 'qtyActual',
    header: 'Actual Receive Qty',
    accessorFn: originalRow =>
      originalRow.qtyActual === null
        ? '-'
        : format(originalRow?.qtyActual || originalRow.qtyReceived - originalRow.qtyReturned)
  }
]

export default columns
