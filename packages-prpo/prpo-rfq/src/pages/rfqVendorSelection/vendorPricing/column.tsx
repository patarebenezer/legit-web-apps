import { MRT_ColumnDef } from 'material-react-table'

import { IListVendorPricing } from '../../../types'
import { CoreUtilsNumbro } from '@prpo/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (params: any): MRT_ColumnDef<IListVendorPricing>[] => [
  {
    header: 'No',
    // Cell: ({ row }) => <>{row.index + 1 + params?.data?.length * (params?.currentPage - 1)}</>,
    Cell: ({ row }) => <>{row.index + 1}</>,
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'vendor_code',
    header: 'Vendor',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <span>
          {row.original.vendor_code} - {row.original.vendor_name}
        </span>
      ) : (
        <span>-</span>
      ),
    size: 120
    // enableColumnFilter: false
  },
  {
    accessorKey: 'after_discount',
    header: 'Price',
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'vendor_curr',
    header: 'Currency',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'vendor_qty',
    header: 'Qty',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>-</span>,
    size: 50
    // enableColumnFilter: false
  }
  // {
  //   header: 'Action',
  //   Cell: ({ row }) => (
  //     <Button
  //       color='primary'
  //       variant='contained'
  //       size='small'
  //       onClick={() => {
  //         showDetail(row.original)
  //       }}
  //     >
  //       <div style={{ color: 'white' }}>Detail</div>
  //     </Button>
  //   ),
  //   enableColumnFilter: false
  // }
]

export default columns
