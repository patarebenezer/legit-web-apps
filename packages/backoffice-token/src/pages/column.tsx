import { MRT_ColumnDef } from 'material-react-table'
import { IListToken } from '../types'
import { Box } from '@mui/material'
import { Commons } from '@backoffice/utils'
import { startCase, lowerCase } from 'lodash'

const toTitleCase = (str: any) => {
  return startCase(lowerCase(str))
}

const buttonSx = (variant: 'MAIN' | 'SUCCESS' | 'OUTLINE' | 'LIGHT', hasAccses: boolean) => {
  const bgColor = {
    MAIN: '#666CFF',
    SUCCESS: '#72E128',
    OUTLINE: '#FFFFFF',
    LIGHT: '#FFFFFF'
  }
  return {
    backgroundColor: bgColor[variant],
    borderRadius: '16px',
    color: variant === 'OUTLINE' ? '#666CFF' : variant === 'LIGHT' ? '#26C6F9' : '#FFFFFF',
    textAlign: 'center',
    alignItems: 'center',
    py: '4px',
    boxSizing: 'content-box',
    px: '13px',
    cursor: 'pointer',
    display: hasAccses ? 'block' : 'none',
    border: variant === 'OUTLINE' ? '1px solid #666CFF' : variant === 'LIGHT' ? '1px solid #26C6F9' : ''
  }
}

const columns = (
  onClickTicketDetail: (_row: IListToken) => void,
  onClickOpenModalDelete: (_row: IListToken) => void,
  onClickTopUp: (_row: IListToken) => void,
  onClickRefund: (_row: IListToken) => void,
  onClickPresale: (_row: IListToken) => void,
  isVisible: boolean
): MRT_ColumnDef<IListToken>[] => [
  {
    size: 300,
    enableColumnFilter: false,
    enableSorting: false,
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Box
          sx={() => buttonSx('MAIN', true)}
          onClick={() => {
            onClickTicketDetail(row.original)
          }}
        >
          View
        </Box>
        {/* <Box
          sx={() => buttonSx('MAIN', isVisible)}
          onClick={() => {
            onClickOpenModalDelete(row.original)
          }}
        >
          Delete
        </Box> */}
        <Box sx={() => buttonSx('SUCCESS', isVisible)} onClick={() => onClickTopUp(row.original)}>
          Top-Up
        </Box>
        <Box sx={() => buttonSx('OUTLINE', isVisible)} onClick={() => onClickRefund(row.original)}>
          Refund
        </Box>
        <Box
          sx={() => buttonSx('LIGHT', isVisible)}
          onClick={() => {
            onClickPresale(row.original)
          }}
        >
          Presale
        </Box>
      </Box>
    )
  },
  {
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={{
          borderRadius: '16px',
          border:
            cell.getValue<string>() === 'ACTIVE'
              ? '1px solid #72e128'
              : cell.getValue<string>() === 'INACTIVE'
              ? '1px solid #6D788D'
              : '1px solid #FDB528',
          color:
            cell.getValue<string>() === 'ACTIVE'
              ? '#72e128'
              : cell.getValue<string>() === 'INACTIVE'
              ? '#6D788D'
              : '#fdb528',
          py: '0.25rem',
          px: '25px',
          width: 'min-content',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'ACTIVE' ? (
          <span>Active</span>
        ) : cell.getValue<string>() === 'INACTIVE' ? (
          <span>Non Active</span>
        ) : cell.getValue<string>() === 'DRAFT' ? (
          <span>Draft</span>
        ) : cell.getValue<string>() ? (
          <span>{cell.getValue<string>()}</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'ACTIVE' },
      { text: 'Non Active', value: 'INACTIVE' },
      { text: 'Draft', value: 'Draft' }
    ],
    enableSorting: false
  },
  {
    accessorKey: 'eventName',
    header: 'Event Name',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'currencyName',
    header: 'Currency Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    accessorKey: 'tokenValue',
    header: 'Token Value',
    Cell: ({ cell }) => (cell.getValue<string>() ? Commons.numberSeparator(cell.getValue<string>()) : <span>-</span>),
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    accessorKey: 'type',
    header: 'Type',
    Cell: ({ cell }) => (cell.getValue<string>() ? toTitleCase(cell.getValue<string>()) : <span>-</span>),
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    accessorKey: 'bundle',
    header: 'Bundle',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false,
    enableColumnFilter: false
  }
]

export default columns
