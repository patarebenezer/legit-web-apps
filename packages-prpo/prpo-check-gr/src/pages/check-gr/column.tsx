import { MRT_ColumnDef } from 'material-react-table'

import { IListGR } from '../../types'

import moment from 'moment'

import { Cancel, CheckCircle } from '@mui/icons-material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  openGRInfo: (dataGR: any) => void,
  openGRSended: (dataBgHist: any) => void
): MRT_ColumnDef<IListGR>[] => [
  {
    accessorKey: 'site_ref',
    header: 'SITE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
    // enableColumnFilter: false
  },
  {
    accessorKey: 'po_num',
    header: 'PO NUM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
    // enableColumnFilter: false
  },

  {
    accessorKey: 'po_date',
    header: 'PO DATE',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY hh:mm') : <span>-</span>,
    size: 120
    // enableColumnFilter: false
  },
  {
    accessorKey: 'whse_code',
    header: 'WHSE',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <span>{`${cell.getValue<string>() + ' - ' + row.original.whse_name}`}</span>
      ) : (
        <span>-</span>
      ),
    size: 220
    // enableColumnFilter: false
  },
  {
    accessorKey: 'vendor_code',
    header: 'Vendor',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <span>{`${cell.getValue<string>() + ' - ' + row.original.vendor_name}`}</span>
      ) : (
        <span>-</span>
      ),
    size: 220
    // enableColumnFilter: false
  },
  {
    accessorKey: 'dataGR',
    header: 'SUDAH GR',
    Cell: ({ row }) =>
      row.original.dataGR?.length > 0 ? (
        <CheckCircle sx={{ color: '#27ae60', cursor: 'pointer' }} onClick={() => openGRInfo(row.original.dataGR)} />
      ) : (
        <Cancel sx={{ color: '#eb4d4b' }} />
      ),
    size: 60
    // enableColumnFilter: false
  },
  {
    accessorKey: 'dataBgHist',
    header: 'GR SLIP TERKIRIM',
    Cell: ({ row }) =>
      row.original.dataBgHist?.length > 0 ? (
        <CheckCircle
          sx={{ color: '#27ae60', cursor: 'pointer' }}
          onClick={() => openGRSended(row.original.dataBgHist)}
        />
      ) : (
        <Cancel sx={{ color: '#eb4d4b' }} />
      ),
    size: 60
    // enableColumnFilter: false
  }
]

export default columns
