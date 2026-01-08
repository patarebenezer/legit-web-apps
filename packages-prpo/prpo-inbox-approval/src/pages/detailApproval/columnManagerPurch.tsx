import { MRT_ColumnDef } from 'material-react-table'

import { IListApproval } from '../../types'
import { CoreUtilsNumbro } from '@prpo/utils'

import { styled } from '@mui/material/styles'
import { Badge } from '@mui/material'
import { Description, Attachment } from '@mui/icons-material'

// import { Box } from '@mui/material'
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

const columnsManagerPurch = (
  showDetail: (_row: any) => void,
  showAttachment: (_row: any) => void,
  params: any
): MRT_ColumnDef<IListApproval>[] => [
  {
    accessorKey: 'detail_id',
    header: 'id',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    enableHiding: false,
    size: 50
  },
  {
    accessorKey: 'req_num_desc',
    header: 'REQ NUM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'req_line',
    header: 'REQ LINE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'remarks',
    header: 'NOTES',
    Cell: ({ cell, row }) => (
      <Badge
        overlap='circular'
        onClick={() => {
          cell.getValue<string>() !== '' && showDetail(row.original)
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
    header: 'ATTACHMENT',

    Cell: ({ cell, row }) => (
      <>
        {row.original.stage_approval === 'P' ? (
          <Badge
            overlap='circular'
            onClick={() => {
              cell.getValue<boolean>() === true && showAttachment(row.original)
            }}
            sx={{ cursor: 'pointer', ml: 7 }}
            badgeContent={cell.getValue<boolean>() === true && <BadgeContentErrorSpan sx={{ mt: 1.2 }} />}
          >
            <Attachment />
          </Badge>
        ) : (
          <span style={{ marginLeft: '35px' }}>-</span>
        )}
      </>
    ),
    size: 50
  },
  {
    accessorKey: 'whse_code',
    header: 'WHSE CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'item_code',
    header: 'ITEM CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'item_desc',
    header: 'ITEM DESC',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'stage_approval',
    header: 'STAGE APPROVAL',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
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
    header: 'UoM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    // enableColumnFilter: false
    size: 50
  },
  {
    accessorKey: 'vendor_code',
    header: 'VENDOR',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <span>{cell.getValue<string>() + ' - ' + row.original.vendor_name}</span>
      ) : (
        <span>-</span>
      ),
    // enableColumnFilter: false
    size: 100
  },
  {
    accessorKey: 'price',
    header: 'PRICE',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        CoreUtilsNumbro.default.formatCurrency(Number(cell.getValue<string>()).toFixed(2))
      ) : (
        <span>0</span>
      ),
    // enableColumnFilter: false
    size: 120
  },
  {
    accessorKey: 'discount',
    header: 'DISCOUNT',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        CoreUtilsNumbro.default.formatCurrency(Number(cell.getValue<string>()).toFixed(2))
      ) : (
        <span>0</span>
      ),
    // enableColumnFilter: false
    size: 120
  },
  {
    accessorKey: 'subtotal_price',
    header: 'SUBTOTAL PRICE',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        CoreUtilsNumbro.default.formatCurrency(Number(cell.getValue<string>()).toFixed(2))
      ) : (
        <span>0</span>
      ),
    // enableColumnFilter: false
    size: 120
  },
  {
    header: 'STAGE',
    Cell: ({ cell, row }) => (cell.getValue<string>() ? <span>{row.original.stage_approval}</span> : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  }
]

export default columnsManagerPurch
