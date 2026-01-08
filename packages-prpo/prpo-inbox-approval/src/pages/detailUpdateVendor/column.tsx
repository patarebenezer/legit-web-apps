import { MRT_ColumnDef } from 'material-react-table'
import { CoreUtilsNumbro } from '@prpo/utils'
import { IListApproval } from '../../types'
import { Badge, styled } from '@mui/material'
import { Description, AddLink } from '@mui/icons-material'

// import moment from 'moment'
// import { Button } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const BadgeContentErrorSpan = styled('span')(({ theme }) => ({
  width: 5,
  height: 5,
  borderRadius: '50%',
  backgroundColor: theme.palette.error.main,
  boxShadow: `0 0 0 2px ${theme.palette.background.paper}`
}))

const columns = (
  showDetail: (_row: any) => void,
  showAttachment: (_row: any) => void,
  params: any
): MRT_ColumnDef<IListApproval>[] => [
  {
    accessorKey: 'id',
    header: 'id',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    enableHiding: false,
    size: 50
  },
  {
    accessorKey: 'req_num_desc',
    header: 'Req Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'req_line',
    header: 'Req Line',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'remarks',
    header: 'Notes',
    Cell: ({ cell, row }) => (
      <Badge
        overlap='circular'
        onClick={() => {
          cell.getValue<string>() !== null && showDetail(row.original)
        }}
        sx={{ cursor: 'pointer' }}
        badgeContent={cell.getValue<string>() && <BadgeContentErrorSpan />}
      >
        <Description />
      </Badge>
    ),
    size: 50
  },
  {
    accessorKey: 'attachment',
    header: 'Attachment',
    Cell: ({ cell, row }) => (
      <Badge
        overlap='circular'
        onClick={() => {
          showAttachment(row.original)
        }}
        sx={{ cursor: 'pointer', ml: 7 }}
        badgeContent={cell.getValue<boolean>() === true && <BadgeContentErrorSpan sx={{ mt: 1.2 }} />}
      >
        <AddLink />
      </Badge>
    ),
    size: 50
  },
  {
    accessorKey: 'item_code',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'item_desc',
    header: 'Item Desc',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'qty',
    header: 'QTY',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'uom',
    header: 'UOM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    header: 'Vendor',
    Cell: ({ row }) =>
      row.original.vendor_code ? (
        <span>
          {row.original.vendor_code} - {row.original.vendor_name}
        </span>
      ) : (
        <span>-</span>
      ),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'vendor_price',
    header: 'Price',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'discount',
    header: 'Discount',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    // enableColumnFilter: false
    size: 50
  },
  // {
  //   accessorKey: 'site_code',
  //   header: 'Site Code',
  //   Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
  //   // enableColumnFilter: false
  //   size: 50
  // },
  // {
  //   accessorKey: 'site_name',
  //   header: 'Site Name',
  //   Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  //   // enableColumnFilter: false
  //   // size: 50
  // },
  {
    accessorKey: 'whse_code',
    header: 'Whse Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter:
    // enableColumnFilter: false
    // size: 50
  }
]

export default columns
